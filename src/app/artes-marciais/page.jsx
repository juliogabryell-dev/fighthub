import MartialArtCard from '@/components/MartialArtCard';
import { TOP_MARTIAL_ARTS } from '@/lib/constants';

export const metadata = {
  title: 'Modalidades | FightLog',
};

export default function ArtesMarciais() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="font-bebas text-5xl text-theme-text tracking-wider">
          MODALIDADES
        </h1>
        <p className="font-barlow text-theme-text/50 mt-3 text-lg">
          Top 20 modalidades
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 auto-rows-fr gap-4">
        {TOP_MARTIAL_ARTS.map((art, index) => (
          <MartialArtCard key={art.id} art={art} index={index} />
        ))}
      </div>
    </main>
  );
}
