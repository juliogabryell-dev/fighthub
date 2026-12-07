export default function MartialArtDetailCard({ art, position, total }) {
  return (
    <div className="bg-gradient-to-br from-dark-card to-dark-card2 rounded-2xl border border-theme-border/[0.06] overflow-hidden">
      {/* Header Area */}
      <div className="relative h-48 bg-gradient-to-br from-brand-red/30 to-brand-gold/15 flex items-center justify-center">
        {position && (
          <span className="absolute top-4 left-5 font-bebas text-xl tracking-wider text-theme-text/60">
            #{String(position).padStart(2, '0')}
            {total ? <span className="text-theme-text/30"> / {total}</span> : null}
          </span>
        )}
        {art.image ? (
          <img src={art.image} alt={art.name} width={144} height={144} className="w-36 h-36 drop-shadow-2xl" />
        ) : (
          <span className="text-[72px]">{art.icon}</span>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-10">
        {/* Title */}
        <h1 className="font-bebas text-4xl sm:text-5xl text-theme-text tracking-wider mb-4">
          {art.name}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-8">
          {art.origin && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-gold/15 text-brand-gold rounded-full text-sm font-barlow-condensed">
              📍 {art.origin}
            </span>
          )}
          {art.popularRegion && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/15 text-brand-red rounded-full text-sm font-barlow-condensed">
              🌍 {art.popularRegion}
            </span>
          )}
        </div>

        {/* History Section */}
        {art.history && (
          <div className="mb-8">
            <h2 className="font-barlow-condensed text-brand-gold uppercase tracking-widest text-sm font-semibold mb-3">
              HISTÓRIA
            </h2>
            <p className="font-barlow text-base text-theme-text/70 leading-relaxed">
              {art.history}
            </p>
          </div>
        )}

        {/* Ranking Section */}
        {art.ranking && (
          <div>
            <h2 className="font-barlow-condensed text-brand-red uppercase tracking-widest text-sm font-semibold mb-3">
              SISTEMA DE GRADUAÇÃO
            </h2>
            <div className="bg-brand-red/[0.08] rounded-xl border border-brand-red/15 p-6">
              <p className="font-barlow text-base text-theme-text/70 leading-relaxed">
                {art.ranking}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
