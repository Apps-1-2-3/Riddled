'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { migrateLegacyProgress, readProgress, writeProgress } from '@/utils/progressStorage';
import { syncProgress, upsertProgress } from '@/utils/supabase/syncProgress';
import { createClient } from '@/utils/supabase/client';
import { emptyProgress, mergeProgress, progressDelta, progressPrefix, withoutImportedGuest, type Progress } from '@/utils/userProgress';

type ProgressView = {
  owner: string | null | undefined;
  progress: Progress;
  ready: boolean;
  syncFailed: boolean;
};
type ProgressContextValue = ProgressView & {
  save: (owner: string | null, records: Progress) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);
const initial: ProgressView = { owner: undefined, progress: emptyProgress(), ready: false, syncFailed: false };

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState(initial);
  const active = useRef<ProgressView>(initial);
  const requestSync = useRef<(records?: Progress) => void>(() => {});

  function publish(next: ProgressView) {
    active.current = next;
    setView(next);
  }

  useEffect(() => {
    const client = createClient();
    migrateLegacyProgress(null);
    let mounted = true;
    let generation = 0;
    let syncing = false;
    let queued = false;
    let newResults = emptyProgress();
    let timer: ReturnType<typeof setTimeout> | undefined;

    function enqueue(records?: Progress) {
      if (!client || !active.current.owner) return;
      if (records) newResults = mergeProgress(newResults, records);
      queued = true;
      if (!syncing && timer === undefined) timer = setTimeout(run, 0);
    }

    async function run() {
      timer = undefined;
      const session = generation;
      const snapshot = active.current;
      const owner = snapshot.owner;
      if (!client || !owner || !mounted) return;
      const isCurrent = () => mounted && session === generation;
      const guest = readProgress(null);
      const local = mergeProgress(mergeProgress(readProgress(owner), snapshot.progress), guest);
      const immediate = newResults;
      newResults = emptyProgress();
      queued = false;
      syncing = true;
      try {
        const written = await upsertProgress(client, owner, immediate, isCurrent);
        if (!written || !isCurrent()) return;
        const synced = await syncProgress(client, owner, mergeProgress(local, written), isCurrent);
        if (!synced || !isCurrent()) return;
        const latest = mergeProgress(readProgress(owner), active.current.progress);
        const combined = mergeProgress(synced, latest);
        writeProgress(owner, combined);
        writeProgress(null, withoutImportedGuest(readProgress(null), guest));
        publish({ owner, progress: combined, ready: true, syncFailed: false });
      } catch (error) {
        console.error('Could not sync Riddled progress with Supabase', error);
        if (isCurrent()) publish({ ...active.current, ready: true, syncFailed: true });
      } finally {
        syncing = false;
        if (mounted && queued) enqueue();
      }
    }

    function changeOwner(owner: string | null) {
      if (active.current.owner === owner) {
        if (!active.current.ready) enqueue();
        return;
      }
      generation += 1;
      newResults = emptyProgress();
      const cached = migrateLegacyProgress(owner);
      const progress = owner ? mergeProgress(readProgress(null), cached) : cached;
      // Guest records stay in their own storage until both cloud writes succeed.
      publish({ owner, progress, ready: !owner, syncFailed: false });
      enqueue();
    }

    function storageChanged(event: StorageEvent) {
      const current = active.current;
      if (current.owner === undefined || event.key !== `${progressPrefix(current.owner)}progress`) return;
      const cached = readProgress(current.owner);
      const progress = current.owner ? mergeProgress(current.progress, cached) : cached;
      publish({ ...current, progress });
    }

    requestSync.current = enqueue;
    // Queue network requests outside the Supabase auth callback.
    const subscription = client?.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        changeOwner(session?.user.id ?? null);
        if (event === 'SIGNED_IN') enqueue();
      }
    }).data.subscription;
    if (!client) changeOwner(null);

    function retry() { enqueue(); }
    window.addEventListener('focus', retry);
    window.addEventListener('online', retry);
    window.addEventListener('storage', storageChanged);
    return () => {
      mounted = false;
      generation += 1;
      clearTimeout(timer);
      subscription?.unsubscribe();
      window.removeEventListener('focus', retry);
      window.removeEventListener('online', retry);
      window.removeEventListener('storage', storageChanged);
      requestSync.current = () => {};
    };
  }, []);

  function save(owner: string | null, records: Progress) {
    const current = active.current;
    if (current.owner !== owner) return;
    const saved = mergeProgress(readProgress(owner), current.progress);
    const progress = mergeProgress(saved, records);
    const changes = progressDelta(saved, progress);
    if (!Object.keys(changes.daily).length && !Object.keys(changes.campaigns).length) return;
    writeProgress(owner, progress);
    publish({ ...current, progress });
    requestSync.current(changes);
  }

  return <ProgressContext.Provider value={{ ...view, save }}>{children}</ProgressContext.Provider>;
}

export function useUserProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('ProgressProvider is missing');
  return context;
}
