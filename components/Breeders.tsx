import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Dna } from 'lucide-react';
import { BREEDERS, Breeder } from './breeders';
import { openContact } from './contactIntent';

// Our Breeders (replaced "The Herd"). What matters goes first: the breeder
// bucks, stacked and in order, each with its pedigree up front. The longer
// program story sits short and at the bottom.

const BreederMedia: React.FC<{ buck: Breeder }> = ({ buck }) => {
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(buck.youtubeId || buck.videoSrc);

  return (
    <div className="relative aspect-[4/3] bg-black overflow-hidden">
      {playing && buck.youtubeId ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${buck.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={`${buck.name}, CR Fallow ${buck.role.toLowerCase()}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : playing && buck.videoSrc ? (
        <video
          src={buck.videoSrc}
          poster={buck.image}
          autoPlay
          controls
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <>
          <img
            src={buck.image}
            alt={buck.alt}
            loading="lazy"
            className={`w-full h-full object-cover ${buck.focus}`}
          />
          {buck.caption && (
            <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
              {buck.caption}
            </span>
          )}
          {hasVideo && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute bottom-3 right-3 inline-flex items-center gap-2 bg-ranch-gold text-white text-sm font-bold uppercase tracking-wide px-4 py-2 rounded shadow-lg hover:bg-amber-700 transition-colors"
              aria-label={`Watch a video of ${buck.name}`}
            >
              <Play size={16} /> Watch video
            </button>
          )}
        </>
      )}
    </div>
  );
};

const BreederCard: React.FC<{ buck: Breeder; rank: number }> = ({ buck, rank }) => (
  <article
    id={buck.slug}
    className={`bg-white rounded-xl overflow-hidden shadow-lg border ${rank === 0 ? 'border-ranch-gold border-2' : 'border-slate-200'} md:grid md:grid-cols-2`}
  >
    <BreederMedia buck={buck} />
    <div className="p-6 md:p-8 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-3xl font-serif font-bold text-ranch-navy leading-tight">
            {buck.name}
            {buck.aka && <span className="block text-base font-sans font-normal text-slate-500 mt-1">{buck.aka}</span>}
          </h2>
        </div>
        <span className="bg-ranch-navy text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider whitespace-nowrap mt-1">
          {buck.role}
        </span>
      </div>
      {buck.pedigree && (
        <p className="mt-3 text-lg font-bold text-ranch-gold">
          <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">Pedigree</span>
          {buck.pedigree}
        </p>
      )}
      <ul className="mt-4 space-y-2 text-slate-700">
        {buck.points.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-ranch-gold rounded-full flex-shrink-0" /> {point}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-slate-500 italic">{buck.note}</p>
      <button
        type="button"
        onClick={() =>
          openContact({
            interest: 'Buying Does',
            message: `I'd like to know more about ${buck.name} and what's available out of him or bred to him.`,
          })
        }
        className="mt-6 md:mt-auto self-start inline-flex items-center gap-2 text-ranch-navy font-bold uppercase tracking-wide border-b-2 border-ranch-gold pb-1 hover:text-ranch-gold transition-colors text-sm"
      >
        Ask about {buck.name} <ArrowRight size={16} />
      </button>
    </div>
  </article>
);

const Breeders: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Short header: the bucks start right under it. */}
      <div className="bg-ranch-navy py-10 md:py-14 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Our Breeders</h1>
        <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
          The breeder bucks behind every CR Fallow deer, with the pedigrees that back them.
        </p>
      </div>

      <section className="py-10 md:py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {BREEDERS.map((buck, i) => (
            <BreederCard key={buck.slug} buck={buck} rank={i} />
          ))}

          {/* Grim genetics: sell the line, not the buck. Red 4 isn't for sale
              and has no photo here on purpose. No size claims for Grim
              unless Michael confirms a source. */}
          <article id="grim" className="bg-ranch-navy text-white rounded-xl p-6 md:p-10 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-ranch-gold/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Dna className="text-ranch-gold" size={26} />
              </div>
              <div>
                <span className="text-ranch-gold uppercase tracking-widest text-xs font-bold">Genetics</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold leading-tight">Out of Grim</h2>
              </div>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed">
              Grim is one of the most respected sire lines in chocolate fallow. Red 4, a Grim son, is in our breeding
              lineup, so every fawn he sires carries Grim one generation back.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mt-4">
              We're not selling Red 4. We're offering his genetics.
            </p>
            <button
              type="button"
              onClick={() =>
                openContact({
                  interest: 'Buying Does',
                  message: "I'm interested in your Grim genetics. What do you have available?",
                })
              }
              className="mt-6 inline-flex items-center gap-2 bg-ranch-gold text-white px-6 py-3 rounded font-bold uppercase tracking-wider hover:bg-amber-700 transition-colors text-sm"
            >
              Ask about Grim genetics <ArrowRight size={16} />
            </button>
          </article>

          <div className="text-center pt-2">
            <Link
              to="/sale"
              className="inline-flex items-center justify-center gap-2 bg-ranch-gold text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-amber-700 transition-colors"
            >
              See Deer For Sale <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* The program story, kept short and last. */}
      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-ranch-navy mb-4">How We Breed</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            We select for dependable chocolate color, wide, heavy palmation and solid frames that hold up in South Texas.
            Our herd carries genetics from respected lines, including American Made, Big Wig, Spanky, Grim, Avalanche and
            Snickers, and we pair them with purpose every season.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Breeders;
