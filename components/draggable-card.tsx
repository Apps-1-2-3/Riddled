'use client';

import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import type { GameItem } from './game-types';

type DraggableCardProps = {
  item: GameItem;
  compact?: boolean;
  overlay?: boolean;
  disabled?: boolean;
};

export function DraggableCard({ item, compact = false, overlay = false, disabled = false }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: item.id, disabled: overlay || disabled });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;

  return (
    <motion.article
      ref={overlay ? undefined : setNodeRef}
      style={overlay ? undefined : style}
      {...(overlay || disabled ? {} : listeners)}
      {...(overlay || disabled ? {} : attributes)}
      initial={overlay ? { scale: 0.96, opacity: 0.8 } : false}
      animate={{ scale: isDragging ? 1.035 : 1, opacity: isDragging ? 0.25 : 1 }}
      whileHover={overlay || disabled ? undefined : { y: -5, scale: 1.015 }}
      whileTap={overlay || disabled ? undefined : { scale: 0.97 }}
      className={`card-sheen relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-xl ${compact ? 'aspect-[1.18] w-full' : 'aspect-[1.08] w-full'} ${overlay ? 'rotate-2 cursor-grabbing border-glow-teal/80 shadow-[0_0_35px_rgba(36,246,222,.6)]' : disabled ? 'cursor-default' : 'cursor-grab touch-none active:cursor-grabbing'}`}
    >
      <img src={item.image} alt="" draggable={false} className="h-full w-full object-cover transition duration-500" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent px-3 pb-2.5 pt-9">
        <p className={`${compact ? 'text-[11px]' : 'text-sm'} truncate font-bold tracking-wide text-white`}>{item.name}</p>
        {!compact && <p className="mt-0.5 text-[10px] uppercase tracking-[.16em] text-glow-teal/75">Drag to sequence</p>}
      </div>
    </motion.article>
  );
}
