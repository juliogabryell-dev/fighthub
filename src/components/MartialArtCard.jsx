import Link from 'next/link';
import Icon from './Icon';

export default function MartialArtCard({ art, index }) {
  const { id, name, shortName, origin, icon, image } = art;
  const label = shortName || name;
  const number = String(index + 1).padStart(2, '0');

  return (
    <Link href={`/artes-marciais/${id}`} className="block h-full">
      <div className="h-full flex flex-col card-hover bg-gradient-to-b from-dark-card to-dark-card2 rounded-xl border border-theme-border/5 p-5 transition-all duration-300 hover:border-brand-red/30 group relative overflow-hidden">
        {/* Background Number */}
        <span className="absolute -top-2 -right-1 font-bebas text-[80px] leading-none text-theme-text/[0.03] select-none pointer-events-none">
          #{number}
        </span>

        {/* Icon */}
        {image ? (
          <img
            src={image}
            alt={name}
            width={96}
            height={96}
            loading="lazy"
            className="w-24 h-24 mb-3 drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="text-4xl mb-3">{icon || '🥋'}</div>
        )}

        {/* Name */}
        <h3 title={name} className="line-clamp-2 font-bebas text-2xl text-theme-text tracking-wide mb-1 group-hover:text-brand-red transition-colors">
          {label}
        </h3>

        {/* Origin */}
        {origin && (
          <p className="text-xs text-theme-text/40 font-barlow-condensed flex items-center gap-1 mb-4">
            <span>📍</span>
            {origin}
          </p>
        )}

        {/* Saiba mais link */}
        <div className="mt-auto flex items-center gap-1 text-brand-red text-xs font-barlow-condensed uppercase tracking-wider font-semibold group-hover:gap-2 transition-all">
          Saiba mais
          <Icon name="chevronRight" size={14} />
        </div>
      </div>
    </Link>
  );
}
