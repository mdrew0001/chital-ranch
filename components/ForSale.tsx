import React, { useState } from 'react';
import { Animal } from '../types';
import { Filter, ArrowRight } from 'lucide-react';
import { openContact, interestForAnimalType } from './contactIntent';

const MOCK_ANIMALS: Animal[] = [
  {
    id: '1',
    name: 'Breeder Bucks',
    type: 'Buck',
    age: 'Various',
    price: 'Contact for Pricing',
    description: 'Quality chocolate fallow bucks with proven genetics. Wide palmation, solid frames, and dependable color. Built for South Texas conditions.',
    imageUrl: '/images/medslideclose.jpg',
    status: 'Available'
  },
  {
    id: '2',
    name: 'Stocker Does',
    type: 'Doe',
    age: 'Various',
    price: 'Contact for Pricing',
    description: 'Chocolate does with quality bloodlines from our breeding program. Proven maternal genetics and consistent chocolate coloring.',
    imageUrl: '/images/does-pasture.jpg',
    status: 'Available'
  },
  {
    id: '3',
    name: 'Young Bucks',
    type: 'Buck',
    age: 'Yearling',
    price: 'Contact for Pricing',
    description: 'Promising young bucks showing excellent frame and color development. Perfect for growing out in your program.',
    imageUrl: '/images/two-deer.jpg',
    status: 'Available'
  },
  {
    id: '4',
    name: 'Bred Does',
    type: 'Doe',
    age: 'Various',
    price: 'Contact for Pricing',
    description: 'Exposed does bred to our top herd sires. Get a head start on your breeding program with proven genetics.',
    imageUrl: '/images/herd-grazing.jpg',
    status: 'Inquire'
  },
  {
    id: '5',
    name: 'Semen Straws',
    type: 'Semen',
    age: 'N/A',
    price: 'Contact for Pricing',
    description: 'Frozen semen straws, including straws from Snickers (pictured). Expand your genetics without transporting live animals. We also have bucks and does out of Snickers. Ask which sires we currently have straws from.',
    imageUrl: '/images/buck-front.png',
    status: 'Available'
  }
];

// Bucks in the breeding program, so buyers can see which lines their stock
// can come from. Keep in step with Featured Bucks on The Herd page. Claim only
// pedigree and facts: what young bucks pass on hasn't been seen yet.
const BLOODLINES = [
  { name: 'Bomber', role: 'Herd Sire', line: 'American Made over Midnight' },
  { name: 'HD', role: 'Breeder Buck', line: 'Big Wig over Heath' },
  { name: 'Mudslide', role: 'Breeder Buck', line: 'Avalanche son. Semen available.' },
  { name: 'B-28', role: 'Breeder Buck', line: 'Mudslide son' },
  { name: 'Red-4', role: 'Breeder Buck', line: 'Grim son' },
  { name: 'Snickers', role: 'Semen Straws', line: 'Straws, plus bucks and does out of Snickers' },
];

const ForSale: React.FC = () => {
  // Only types that currently have listings get a button (no empty "Fawns").
  const FILTERS = [
    { type: 'All', label: 'All' },
    { type: 'Buck', label: 'Bucks' },
    { type: 'Doe', label: 'Does' },
    { type: 'Fawn', label: 'Fawns' },
    { type: 'Semen', label: 'Semen' },
  ] as const;
  const [filter, setFilter] = useState<'All' | 'Buck' | 'Doe' | 'Fawn' | 'Semen'>('All');

  const filteredAnimals = filter === 'All'
    ? MOCK_ANIMALS
    : MOCK_ANIMALS.filter(a => a.type === filter);

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="relative py-24 bg-ranch-navy">
        <div className="absolute inset-0 opacity-40">
           <img
            src="/images/herd-mixed.jpg"
            alt="Deer in field"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Available Stock</h1>
          <p className="text-slate-200 max-w-2xl mx-auto text-lg">
            Quality chocolate fallow deer from proven Texas bloodlines. Whether you're starting a new program or adding to an existing herd, we have animals that deliver consistent results.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4 overflow-x-auto">
          <Filter size={20} className="text-ranch-gold flex-shrink-0" />
          <span className="font-bold text-ranch-navy mr-2">Filter:</span>
          {FILTERS.filter((f) => f.type === 'All' || MOCK_ANIMALS.some((a) => a.type === f.type)).map(({ type, label }) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${
                filter === type
                  ? 'bg-ranch-navy text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Listings */}
      <section className="py-16 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredAnimals.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-slate-500">No animals currently available in this category.</p>
              <button onClick={() => setFilter('All')} className="mt-4 text-ranch-gold font-bold hover:underline">View All</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAnimals.map((animal) => (
                <div key={animal.id} className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300 group flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={animal.imageUrl} 
                      alt={animal.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded shadow-md text-xs font-bold uppercase tracking-wide ${
                      animal.status === 'Available' ? 'bg-green-600 text-white' : 
                      animal.status === 'Pending' ? 'bg-yellow-500 text-black' : 'bg-red-600 text-white'
                    }`}>
                      {animal.status}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold font-serif text-ranch-navy">{animal.name}</h3>
                      <span className="text-ranch-gold font-bold text-lg">{animal.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-wider mb-4">
                      <span className="bg-slate-100 px-2 py-1 rounded">{animal.type}</span>
                      <span>•</span>
                      <span>{animal.age}</span>
                    </div>
                    <p className="text-slate-600 text-sm mb-6 flex-1 leading-relaxed">
                      {animal.description}
                    </p>
                    <div className="pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          openContact({
                            interest: interestForAnimalType(animal.type),
                            message: `I'm interested in ${animal.name}. Please send details and availability.`,
                          })
                        }
                        className="flex items-center justify-center gap-2 w-full text-center bg-ranch-navy text-white py-3 rounded hover:bg-slate-800 transition-colors text-sm font-bold uppercase tracking-wider"
                      >
                        Inquire Interest <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bloodlines */}
      <section className="py-16 bg-ranch-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-ranch-gold uppercase tracking-widest text-sm font-bold">Our Breeding Program</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2 mb-4">Bloodlines Behind Our Stock</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              We breed across several lines, so buyers have real options. Ask which pairings are available as bred does, fawns or young stock.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BLOODLINES.map((b) => (
              <div key={b.name} className="bg-slate-800 rounded-lg p-5 border-l-4 border-ranch-gold">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <h3 className="text-xl font-serif font-bold text-ranch-gold">{b.name}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{b.role}</span>
                </div>
                <p className="text-slate-300 text-sm">{b.line}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() =>
                openContact({
                  message: "I'd like to know which bloodlines and pairings you have available.",
                })
              }
              className="inline-flex items-center gap-2 bg-ranch-gold text-white px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-amber-600 transition-colors text-sm"
            >
              Ask About Bloodlines <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Sales Info Block */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-serif font-bold text-ranch-navy mb-4">What We Offer</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-ranch-gold rounded-full mt-2 flex-shrink-0"></span>
                  <span>Live cover from proven breeder bucks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-ranch-gold rounded-full mt-2 flex-shrink-0"></span>
                  <span>Covered does with strong color traits</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-ranch-gold rounded-full mt-2 flex-shrink-0"></span>
                  <span>Yearlings with steady development</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-ranch-gold rounded-full mt-2 flex-shrink-0"></span>
                  <span>Breeder bucks available by rotation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-ranch-gold rounded-full mt-2 flex-shrink-0"></span>
                  <span>Frozen semen from top herd sires</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-ranch-navy mb-4">Buyer Experience</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Buyers can expect clear communication, accurate descriptions, and healthy animals ready for breeding or pasture.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We stand behind what we sell with honest representation and a commitment to helping buyers find the right fit for their goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ranch-gold py-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-2xl font-bold font-serif mb-4">Ready to Talk?</h2>
            <p className="mb-8">Contact us anytime to discuss herd goals, availability, or breeding plans.</p>
            <button type="button" onClick={() => openContact()} className="inline-block bg-white text-ranch-gold px-8 py-3 rounded font-bold uppercase hover:bg-slate-100 transition-colors">
                Contact Us
            </button>
        </div>
      </section>
    </div>
  );
};

export default ForSale;