// The breeder bucks shown on Our Breeders (and the strip on the home page),
// in display order: HD first (the main buck to feature), per John's feedback.
// Never remove, rename or replace a buck here without Michael's OK.
//
// Keep every card the same shape: pedigree up front, age in the photo label
// ("<name> at N yo", only for bucks 4 and under), four short bullets about what
// the photo shows (antlers first, then color and frame) and a one-line note.
// Leave `pedigree` empty when a buck's pedigree isn't one to lead with.
// A video is optional: not every buck needs one.
// Snickers is semen only (Deer For Sale > Semen Straws), never listed here.

export type Breeder = {
  slug: string;
  name: string;
  aka?: string;
  pedigree: string;
  role: string;
  image: string;
  caption?: string;
  alt: string;
  focus: string;
  points: string[];
  note: string;
  youtubeId?: string;
  videoSrc?: string;
};

export const BREEDERS: Breeder[] = [
  {
    slug: 'hd',
    name: 'HD',
    aka: 'Hippity Dippity',
    pedigree: 'Big Wig over Heath',
    role: 'Breeder Buck',
    image: '/images/hd.jpg',
    caption: 'HD at 4 yo',
    alt: 'HD (Hippity Dippity) at 4 years old, chocolate fallow breeder buck at CR Fallow, by Big Wig over Heath',
    focus: 'object-top',
    points: ['Exceptional Width and Height', 'Massive Palms with Long Points', 'Heavy Beams and Long Brow Tines', 'Rich Chocolate Color'],
    note: 'Our biggest buck, and a standout in any pasture.',
    youtubeId: '-O1yNMTNJSU',
  },
  {
    slug: 'bomber',
    name: 'Bomber',
    pedigree: 'American Made over Midnight',
    role: 'Herd Sire',
    image: '/images/new-buck.jpg',
    caption: 'Bomber at 3 yo',
    alt: 'Bomber at 3 years old, chocolate fallow herd sire at CR Fallow, by American Made over Midnight',
    focus: 'object-center',
    points: ['Deep, Heavy Palms', 'Long Points Along the Palm Edge', 'Dark Chocolate Coat', 'Big, Strong Frame'],
    note: 'Our herd sire and the newest addition to our program.',
  },
  {
    slug: 'mudslide',
    name: 'Mudslide',
    pedigree: 'Avalanche son',
    role: 'Breeder Buck',
    image: '/images/mudslide-natural.jpg',
    alt: 'Mudslide, chocolate fallow breeder buck at CR Fallow, an Avalanche son',
    focus: 'object-[50%_25%]',
    points: ['Wide, Sweeping Spread', 'Long, Upswept Palms', 'Deep Chocolate Color', 'Proven Breeder'],
    note: 'A foundation buck in our program and the sire of B-28.',
    videoSrc: '/videos/mudslide herd page.mp4',
  },
  {
    slug: 'b-28',
    name: 'B-28',
    pedigree: 'Mudslide son',
    role: 'Breeder Buck',
    image: '/images/b-28.jpg',
    caption: 'B-28 at 2 yo',
    alt: 'B-28 at 2 years old, a Mudslide son and a breeder buck at CR Fallow',
    focus: 'object-center',
    points: ['Well-Formed Palms for His Age', 'Good Height and Tine Length', 'Chocolate Color', 'In Service Now'],
    note: 'One of the young Mudslide-sired bucks we are breeding to now.',
  },
];
