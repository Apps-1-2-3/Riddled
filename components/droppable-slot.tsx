'use client';

import { useDroppable } from '@dnd-kit/core';
import { AnimatePresence, motion } from 'framer-motion';
import { DraggableCard } from './draggable-card';
import type { GameItem } from './game-types';

type DroppableSlotProps = {
  index: number;
  item?: GameItem;
  isFlashing: boolean;
  isWon: boolean;
};

export function DroppableSlot({ index, item, isFlashing, isWon }: DroppableSlotProps) {
  const { isOver, setNodeRef } = useDroppable({ id: `slot-${index}` });
  return (
    <div className="relative min-w-0">
      <motion.div
        ref={setNodeRef}
        animate={{
          borderColor: isOver ? 'rgba(36,246,222,.9)' : item ? 'rgba(168,121,255,.48)' : 'rgba(148,163,184,.22)',
          scale: isOver && !item ? 1.018 : 1,
        }}
        transition={{ type: 'spring', stiffness: 330, damping: 23 }}
        className={`relative aspect-[1.18] overflow-hidden rounded-2xl border bg-slate-950/35 ${isOver && !item ? 'shadow-neon' : ''}`}
      >
        {item ? (
          <DraggableCard item={item} compact disabled />
        ) : (
          <div className="grid h-full place-items-center text-center">
            <div>
              <p className="text-xs font-bold text-slate-500">{String(index + 1).padStart(2, '0')}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[.18em] text-slate-600">Drop here</p>
            </div>
          </div>
        )}
        <AnimatePresence>
          {isFlashing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.18 }}
              transition={{ duration: 0.28 }}
              className="absolute inset-0 z-20 grid place-items-center border-2 border-red-400 bg-red-500/75 shadow-[inset_0_0_35px_rgba(255,20,60,.85),0_0_25px_rgba(255,20,60,.75)]"
            >
              <span className="text-4xl font-black text-white drop-shadow-lg">×</span>
            </motion.div>
          )}
          {isWon && (
            <motion.div
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '0%', opacity: [0, 0.95, 0.35] }}
              transition={{ delay: index * 0.16, duration: 0.72, ease: [0.2, 0.8, 0.15, 1] }}
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-glow-green/15 via-glow-green/90 to-glow-teal/40 shadow-[inset_0_0_28px_rgba(144,255,70,.9)]"
            />
          )}
        </AnimatePresence>
      </motion.div>
      <div className="mt-2 text-center text-[10px] font-bold tracking-[.16em] text-slate-600">{index + 1}</div>
    </div>
  );
}
