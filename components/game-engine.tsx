'use client';

import { DndContext, DragEndEvent, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { DraggableCard } from './draggable-card';
import { DroppableSlot } from './droppable-slot';
import type { GameConfig } from './game-types';

type GameEngineProps = { config: GameConfig };
type Status = 'idle' | 'playing' | 'won' | 'lost';

const duration = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

export function GameEngine({ config }: GameEngineProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [seconds, setSeconds] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [flashSlot, setFlashSlot] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const itemById = useMemo(() => Object.fromEntries(config.items.map((item) => [item.id, item])), [config.items]);
  const availableItems = config.items.filter((item) => !Object.values(placed).includes(item.id));
  const activeItem = activeId ? itemById[activeId] : undefined;
  const displayedSlots = status === 'lost'
    ? Object.fromEntries(config.correctOrder.map((id, index) => [index, id]))
    : placed;

  useEffect(() => {
    if (status !== 'playing') return;
    const timer = window.setInterval(() => setSeconds((time) => time + 1), 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (flashSlot === null) return;
    const timeout = window.setTimeout(() => setFlashSlot(null), 1100);
    return () => window.clearTimeout(timeout);
  }, [flashSlot]);

  function begin() {
    setStatus('playing');
    setSeconds(0);
    setStrikes(0);
    setPlaced({});
    setFlashSlot(null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);
    if (status !== 'playing' || !event.over) return;
    const itemId = String(event.active.id);
    const slot = Number(String(event.over.id).replace('slot-', ''));
    if (!Number.isInteger(slot) || placed[slot]) return;

    if (config.correctOrder[slot] === itemId) {
      const next = { ...placed, [slot]: itemId };
      setPlaced(next);
      if (Object.keys(next).length === config.correctOrder.length) setStatus('won');
      return;
    }

    setFlashSlot(slot);
    const nextStrikes = strikes + 1;
    setStrikes(nextStrikes);
    if (nextStrikes >= 3) setStatus('lost');
  }

  const ending = status === 'won' || status === 'lost';

  return (
    <main className="relative min-h-screen overflow-hidden pb-12">
      <div className="abyss-grid pointer-events-none absolute inset-0" />
      <motion.div animate={{ x: [0, 24, 0], y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }} className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-glow-purple/15 blur-[110px]" />
      <motion.div animate={{ x: [0, -35, 0], y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 13, ease: 'easeInOut' }} className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-glow-teal/10 blur-[120px]" />

      <section className="relative z-10 mx-auto mt-10 w-full max-w-7xl px-5 sm:mt-14 sm:px-8">
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-glow-pink">{config.eyebrow}</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">{config.title}<span className="text-glow-teal">.</span></h1>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">{config.instruction}</p>
          </div>
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <div className="glass-panel rounded-2xl px-4 py-3 text-center">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Timer</p>
              <p className="mt-0.5 font-mono text-xl font-bold text-white">{duration(seconds)}</p>
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Strikes</p>
              <div className="mt-1.5 flex gap-1.5">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="grid h-7 w-7 place-items-center rounded-md border border-slate-600/50 bg-slate-950/60">
                    <AnimatePresence>{strikes > index && <motion.span initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 16 }} className="text-2xl font-black leading-none text-red-400">×</motion.span>}</AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {status === 'idle' ? (
            <motion.div key="starter" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 1.03 }} className="glass-panel relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-14">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(36,246,222,.16),transparent_44%)]" />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 16, ease: 'linear', repeat: Infinity }} className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-glow-teal/50 bg-glow-teal/10 text-3xl text-glow-teal shadow-neon">✦</motion.div>
              <h2 className="relative mt-6 text-2xl font-black text-white sm:text-3xl">Ready to locate the signal?</h2>
              <p className="relative mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">{config.hint} You have three imperfect readings before the sequence reveals itself.</p>
              <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(36,246,222,.6)' }} whileTap={{ scale: 0.96 }} onClick={begin} className="relative mt-8 rounded-xl bg-glow-teal px-10 py-4 text-sm font-black tracking-[.22em] text-slate-950 shadow-neon">START</motion.button>
            </motion.div>
          ) : (
            <motion.div key="board" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-4 sm:p-7">
              <DndContext sensors={sensors} onDragStart={({ active }) => setActiveId(String(active.id))} onDragCancel={() => setActiveId(null)} onDragEnd={handleDragEnd}>
                <div className="rounded-2xl border border-white/5 bg-black/15 p-3 sm:p-5">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Sequence chamber</p>
                    <p className="text-[10px] font-bold text-glow-teal">{Object.keys(placed).length}/5 LOCKED</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
                    {config.correctOrder.map((_, index) => <DroppableSlot key={index} index={index} item={displayedSlots[index] ? itemById[displayedSlots[index]] : undefined} isFlashing={flashSlot === index} isWon={status === 'won'} />)}
                  </div>
                </div>

                {!ending && (
                  <div className="mt-7">
                    <div className="mb-3 flex items-center justify-between px-1">
                      <p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Unsorted artifacts</p>
                      <p className="text-[10px] text-slate-500">Drag a card into a numbered slot</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
                      {availableItems.map((item) => <DraggableCard key={item.id} item={item} />)}
                    </div>
                  </div>
                )}
                <DragOverlay dropAnimation={{ duration: 230, easing: 'cubic-bezier(.2,.75,.25,1)' }}>{activeItem ? <DraggableCard item={activeItem} overlay /> : null}</DragOverlay>
              </DndContext>

              <AnimatePresence>
                {ending && (
                  <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`mt-7 rounded-2xl border p-5 text-center ${status === 'won' ? 'border-glow-green/50 bg-glow-green/10' : 'border-glow-pink/40 bg-glow-pink/10'}`}>
                    <p className={`text-xs font-bold uppercase tracking-[.24em] ${status === 'won' ? 'text-glow-green' : 'text-glow-pink'}`}>{status === 'won' ? 'Sequence stabilized' : 'Signal collapsed'}</p>
                    <h2 className="mt-2 text-2xl font-black text-white">{status === 'won' ? `Perfect run — ${duration(seconds)}` : 'The correct sequence is now revealed.'}</h2>
                    {status === 'lost' && <p className="mt-2 text-sm text-slate-300">Each artifact is arranged in its correct position above.</p>}
                    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={begin} className="mt-5 rounded-xl border border-white/15 bg-white/10 px-6 py-3 text-xs font-black tracking-[.18em] text-white hover:bg-white/15">PLAY AGAIN</motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
