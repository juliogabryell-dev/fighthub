import { notFound } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/Icon';
import MartialArtDetailCard from '@/components/MartialArtDetailCard';
import MartialArtCarousel from '@/components/MartialArtCarousel';
import { MARTIAL_ARTS_DATA, TOP_MARTIAL_ARTS } from '@/lib/constants';

export async function generateStaticParams() {
  return MARTIAL_ARTS_DATA.map((art) => ({
    id: String(art.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const art = MARTIAL_ARTS_DATA.find((a) => a.id === parseInt(id));
  if (!art) return { title: 'Não encontrado | FightLog' };
  return { title: `${art.name} | FightLog` };
}

export default async function MartialArtDetail({ params }) {
  const { id } = await params;
  const topIndex = TOP_MARTIAL_ARTS.findIndex((a) => a.id === parseInt(id));
  const art = topIndex === -1 ? MARTIAL_ARTS_DATA.find((a) => a.id === parseInt(id)) : TOP_MARTIAL_ARTS[topIndex];

  if (!art) {
    notFound();
  }

  return (
    <main className={`min-h-screen px-6 py-12 mx-auto overflow-x-hidden ${topIndex === -1 ? 'max-w-4xl' : 'max-w-7xl'}`}>
      {/* Back Button */}
      <Link
        href="/artes-marciais"
        className="inline-flex items-center gap-2 text-brand-red font-barlow-condensed uppercase tracking-wider text-sm mb-8 hover:text-brand-red/80 transition-colors"
      >
        <Icon name="chevronLeft" size={16} />
        Voltar
      </Link>

      {topIndex === -1 ? (
        <MartialArtDetailCard art={art} />
      ) : (
        <MartialArtCarousel arts={TOP_MARTIAL_ARTS} initialIndex={topIndex} />
      )}
    </main>
  );
}
