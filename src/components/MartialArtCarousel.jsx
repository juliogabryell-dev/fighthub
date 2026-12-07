'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import MartialArtDetailCard from './MartialArtDetailCard';
import Icon from './Icon';

// Largura do card ativo; o que sobra dos lados mostra uma amostra da modalidade anterior/seguinte
const SLIDE_WIDTH = 'min(48rem, calc(100vw - 6rem))';
const GAP = '1.5rem';

export default function MartialArtCarousel({ arts, initialIndex }) {
  const [index, setIndex] = useState(initialIndex);
  const rootRef = useRef(null);
  const touchStart = useRef(null);
  const total = arts.length;

  const goTo = useCallback(
    (next) => {
      if (next < 0 || next >= total) return;
      setIndex(next);
    },
    [total]
  );

  // URL e título acompanham a modalidade ativa (link compartilhável)
  useEffect(() => {
    const art = arts[index];
    const url = `/artes-marciais/${art.id}`;
    if (window.location.pathname !== url) window.history.replaceState(window.history.state, '', url);
    document.title = `${art.name} | FightLog`;
  }, [index, arts]);

  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'ArrowRight') goTo(index + 1);
      if (e.key === 'ArrowLeft') goTo(index - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, goTo]);

  // Ao trocar de card com a página rolada para baixo, volta ao topo do carrossel
  useEffect(() => {
    const el = rootRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [index]);

  function onTouchStart(e) {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }

  function onTouchEnd(e) {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(dx < 0 ? index + 1 : index - 1);
  }

  const hasPrev = index > 0;
  const hasNext = index < total - 1;

  return (
    <div ref={rootRef} className="scroll-mt-24">
      {/* Navegação superior */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={!hasPrev}
          aria-label="Modalidade anterior"
          className="w-10 h-10 rounded-full bg-theme-text/5 border border-theme-border/10 flex items-center justify-center text-theme-text/60 hover:text-brand-red hover:border-brand-red/30 transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          <Icon name="chevronLeft" size={18} />
        </button>
        <span className="font-bebas text-xl tracking-wider text-theme-text/60 min-w-[5rem] text-center">
          {index + 1} <span className="text-theme-text/30">/ {total}</span>
        </span>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={!hasNext}
          aria-label="Próxima modalidade"
          className="w-10 h-10 rounded-full bg-theme-text/5 border border-theme-border/10 flex items-center justify-center text-theme-text/60 hover:text-brand-red hover:border-brand-red/30 transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          <Icon name="chevronRight" size={18} />
        </button>
      </div>

      {/* Trilho */}
      <div
        className="relative -mx-6"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carrossel"
      >
        <div className="overflow-hidden pb-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className="relative left-1/2 flex items-start transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            gap: GAP,
            transform: `translateX(calc(-1 * (${SLIDE_WIDTH} / 2 + ${index} * (${SLIDE_WIDTH} + ${GAP}))))`,
          }}
        >
          {arts.map((art, i) => {
            const offset = i - index;
            const active = offset === 0;
            const neighbor = Math.abs(offset) === 1;
            return (
              <div
                key={art.id}
                className={`shrink-0 transition-all duration-500 ease-out motion-reduce:transition-none ${
                  active
                    ? 'opacity-100 scale-100'
                    : neighbor
                      ? 'opacity-40 scale-95 cursor-pointer hover:opacity-60'
                      : 'opacity-0 scale-90 pointer-events-none'
                }`}
                style={{ width: SLIDE_WIDTH, transformOrigin: offset < 0 ? 'right top' : offset > 0 ? 'left top' : 'center top' }}
                onClick={neighbor ? () => goTo(i) : undefined}
                aria-hidden={!active}
                inert={active ? undefined : ''}
              >
                <MartialArtDetailCard art={art} position={i + 1} total={total} />
              </div>
            );
          })}
        </div>
        </div>

        {/* Setas laterais sobre as amostras */}
        {hasPrev && (
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label={`Anterior: ${arts[index - 1].name}`}
            className="hidden sm:flex absolute left-3 top-24 w-11 h-11 rounded-full bg-dark-bg/80 backdrop-blur border border-theme-border/15 items-center justify-center text-theme-text hover:text-brand-red hover:border-brand-red/40 transition-all shadow-lg"
          >
            <Icon name="chevronLeft" size={20} />
          </button>
        )}
        {hasNext && (
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label={`Próxima: ${arts[index + 1].name}`}
            className="hidden sm:flex absolute right-3 top-24 w-11 h-11 rounded-full bg-dark-bg/80 backdrop-blur border border-theme-border/15 items-center justify-center text-theme-text hover:text-brand-red hover:border-brand-red/40 transition-all shadow-lg"
          >
            <Icon name="chevronRight" size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
