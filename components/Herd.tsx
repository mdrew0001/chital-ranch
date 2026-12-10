import React from 'react';
import { Dna, Scale, Activity, Heart, Shield, Target } from 'lucide-react';

// Featured bucks on The Herd page. Never remove or replace a buck here
// without Michael's OK; add new ones to the list. Photos sit in a 4:3 frame;
// `focus` picks which part stays in view, so frame each one on the antlers.
// Keep every card the same shape: pedigree in the subtitle, age in the photo
// label ("<name> at N yo", only for bucks 4 and under; age matters less after
// that), four bullets describing what the photo shows
// (antlers first, then color and frame), and a one-line story in the note.
// Say each fact once.
// Snickers lives on the For Sale page (semen straws), not here.
type FeaturedBuck = {
  name: string;
  subtitle: string;
  role: string;
  image: string;
  caption?: string; // short label over the photo, e.g. the buck's age in it
  alt: string;
  focus: string;
  points: string[];
  note: string;
};

const FEATURED_BUCKS: FeaturedBuck[] = [
  {
    name: 'Bomber',
    subtitle: 'American Made over Midnight',
    role: 'Herd Sire',
    image: '/images/new-buck.jpg',
    caption: 'Bomber at 3 yo',
    alt: 'Bomber at 3 years old, chocolate fallow herd sire at CR Fallow, by American Made over Midnight',
    focus: 'object-center',
    points: ['Deep, Heavy Palms', 'Long Points Along the Palm Edge', 'Dark Chocolate Coat', 'Big, Strong Frame'],
    note: 'Our herd sire and the newest addition to our program.',
  },
  {
    name: 'HD',
    subtitle: 'Hippity Dippity · Big Wig over Heath',
    role: 'Breeder Buck',
    image: '/images/hd.jpg',
    caption: 'HD at 4 yo',
    alt: 'HD (Hippity Dippity) at 4 years old, chocolate fallow breeder buck at CR Fallow, by Big Wig over Heath',
    focus: 'object-top',
    points: ['Exceptional Width and Height', 'Massive Palms with Long Points', 'Heavy Beams and Long Brow Tines', 'Rich Chocolate Color'],
    note: 'Our biggest buck, and a standout in any pasture.',
  },
  {
    name: 'Mudslide',
    subtitle: 'Avalanche son',
    role: 'Breeder Buck',
    image: '/images/mudslide-natural.jpg',
    alt: 'Mudslide, chocolate fallow breeder buck at CR Fallow, an Avalanche son',
    focus: 'object-[50%_25%]',
    points: ['Wide, Sweeping Spread', 'Long, Upswept Palms', 'Deep Chocolate Color', 'Proven Breeder'],
    note: 'A foundation buck in our program and the sire of B-28.',
  },
  {
    // Not a single-buck card: B-28 is pictured as one of several young bucks
    // we're breeding to. Keep it framed that way.
    name: 'Up & Comers',
    subtitle: 'Pictured: B-28, Mudslide son',
    role: 'Breeding Now',
    image: '/images/b-28.jpg',
    caption: 'B-28 at 2 yo',
    alt: 'B-28 at 2 years old, a Mudslide son and one of the young bucks CR Fallow is breeding to',
    focus: 'object-center',
    points: ['Young Bucks in Service Now', 'Bred from Our Foundation Lines', 'B-28: Well-Formed Palms for His Age', 'B-28: Good Height and Tine Length'],
    note: "We're breeding to a group of exciting young bucks, B-28 among them. We can't wait to see what they produce.",
  },
];

const Herd: React.FC = () => {
  return (
    <div className="pt-20">
       {/* Header */}
       <div className="relative py-24 bg-ranch-charcoal">
        <div className="absolute inset-0 opacity-40">
           <img
            src="/images/herd-grazing.jpg"
            alt="Herd Grazing"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-serif font-bold text-white mb-4">Our Genetics</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Texas bloodlines. Proven performance. Consistent results.</p>
        </div>
      </div>

      {/* Main Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
             <div className="order-2 md:order-1">
               <video
                 src="/videos/mudslide herd page.mp4"
                 autoPlay
                 loop
                 muted
                 playsInline
                 className="rounded-xl shadow-2xl w-full"
               />
             </div>
             <div className="order-1 md:order-2">
               <h2 className="text-3xl font-serif font-bold text-ranch-navy mb-6">What Sets Our Genetics Apart</h2>
               <p className="text-slate-600 text-lg leading-relaxed mb-6">
                 From our foundation stock to our current breeding lineup, every animal at CR Fallow has been selected with one goal in mind: producing offspring that perform. We focus on dependable chocolate color, solid frames, and animals that are built to thrive in South Texas conditions.
               </p>
               <p className="text-slate-600 text-lg leading-relaxed mb-6">
                 Our program emphasizes bucks with wide, heavy palmation and does with proven maternal instincts. We believe that a great trophy starts with a great mother, and we're committed to producing animals that deliver consistent results year after year.
               </p>
               <p className="text-slate-600 text-lg leading-relaxed">
                 Whether you're looking for breeder bucks, stocker does, or foundation genetics to build your own program, you'll find animals here that have been developed with care and purpose.
               </p>
             </div>
          </div>

          {/* Breeding Pillars */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-ranch-navy mb-4">Our Breeding Philosophy</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Three pillars guide every decision we make in our breeding program.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-slate-50 rounded-xl p-8 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="bg-white w-14 h-14 rounded-lg flex items-center justify-center shadow-sm mb-6">
                <Dna className="text-ranch-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-ranch-navy mb-3">Proven Genetics</h3>
              <p className="text-slate-600">
                Our bloodlines come from respected Texas breeders with documented track records. We don't chase trends—we build on genetics that consistently produce quality offspring generation after generation.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="bg-white w-14 h-14 rounded-lg flex items-center justify-center shadow-sm mb-6">
                <Scale className="text-ranch-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-ranch-navy mb-3">Solid Frames</h3>
              <p className="text-slate-600">
                Antlers are important, but body size supports them. We select for large-framed animals that can withstand the South Texas heat and produce robust offspring that perform well on any ranch.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="bg-white w-14 h-14 rounded-lg flex items-center justify-center shadow-sm mb-6">
                <Heart className="text-ranch-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-ranch-navy mb-3">Herd Health</h3>
              <p className="text-slate-600">
                We maintain a comprehensive health protocol including regular veterinary oversight, quality nutrition programs, and strict biosecurity measures. Healthy animals produce healthy offspring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24 bg-ranch-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-white">Featured Bucks</h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">The foundation of our breeding program. These bucks represent the quality and consistency we're known for.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {FEATURED_BUCKS.map((buck) => (
              <div key={buck.name} className="bg-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={buck.image}
                    alt={buck.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${buck.focus} hover:scale-105 transition-transform duration-500`}
                  />
                  {buck.caption && (
                    <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">{buck.caption}</span>
                  )}
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start gap-3 mb-4">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-ranch-gold">{buck.name}</h3>
                      {buck.subtitle && <p className="text-slate-400 text-sm">{buck.subtitle}</p>}
                    </div>
                    <span className="bg-slate-700 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider whitespace-nowrap">{buck.role}</span>
                  </div>
                  <ul className="space-y-2 text-slate-300 mb-6">
                    {buck.points.map((point) => (
                      <li key={point} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ranch-gold rounded-full flex-shrink-0"></span> {point}</li>
                    ))}
                  </ul>
                  <p className="text-slate-400 italic mt-auto">{buck.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Hunting Ranches */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-ranch-navy mb-6">For Hunting Ranches</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            Our deer perform well on hunting ranches, offering strong color, clean genetics, and good body condition that holds up in everyday pasture settings.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">
            Whether you're stocking a new property or adding quality animals to an existing operation, our focus on structure, temperament, and consistent color gives buyers confidence in every animal we raise.
          </p>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-ranch-navy mb-4">Around the Ranch</h2>
            <p className="text-slate-600">A glimpse of our herd in their natural South Texas habitat.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden rounded-lg">
              <img src="/images/herd-grazing.jpg" alt="Herd grazing" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img src="/images/bucks-water.jpg" alt="Bucks at water" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img src="/images/does-pasture.jpg" alt="Does in pasture" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img src="/images/deer-grazing.jpg" alt="Deer grazing" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Herd;