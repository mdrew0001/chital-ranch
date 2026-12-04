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
    imageUrl: '/images/medslideclose.jpg', // Mudslide: for sale this season (Michael, 12/4)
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
    description: 'Does exposed to our herd sire and breeder bucks. Get a head start on your breeding program with proven genetics.',
    imageUrl: '/images/herd-grazing.jpg',
    status: 'Available'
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

// Bloodlines named in the breeding-program message. A message, not an
// inventory: name lines, not individual bucks (Red-4 isn't marketed), and
// keep "and more" since this isn't everything we have. Don't overstate.
const BLOODLINES = ['American Made', 'Big Wig', 'Spanky', 'Grim', 'Avalanche', 'Snickers'];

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
                    {/* Red is for Sold only; "Inquire" (seasonal, ask first) is neutral. */}
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded shadow-md text-xs font-bold uppercase tracking-wide ${
                      animal.status === 'Available' ? 'bg-green-600 text-white' :
                      animal.status === 'Pending' ? 'bg-yellow-500 text-black' :
                      animal.status === 'Sold' ? 'bg-red-600 text-white' : 'bg-ranch-navy text-white'
                    }`}>
                      {animal.status}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-2">
                      <h3 className="text-2xl font-bold font-serif text-ranch-navy">{animal.name}</h3>
                      <span className="text-ranch-gold font-bold">{animal.price}</span>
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

      {/* Breeding program */}
      <section className="py-20 bg-ranch-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-ranch-gold uppercase tracking-widest text-sm font-bold">Our Breeding Program</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2 mb-6">Deep Genetics, Real Options</h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            Our herd carries genetics from some of the most respected bloodlines in chocolate fallow, and we pair them with purpose every season. That gives buyers real choices, whether you're adding bred does, a young buck or semen to your program.
          </p>
          <ul className="flex flex-wrap justify-center gap-2 mb-6" aria-label="Bloodlines in our herd">
            {BLOODLINES.map((line) => (
              <li key={line} className="px-4 py-1.5 rounded-full border border-ranch-gold/60 text-ranch-gold text-sm font-bold">{line}</li>
            ))}
            <li className="px-4 py-1.5 text-slate-400 text-sm italic">and more</li>
          </ul>
          <p className="text-slate-300 leading-relaxed mb-8">
            Tell us what you're building, and we'll walk you through the pairings we have.
          </p>
          <button
            type="button"
            onClick={() =>
              openContact({
                message: "I'd like to talk about your genetics and which pairings you have available.",
              })
            }
            className="inline-flex items-center gap-2 bg-ranch-gold text-white px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-amber-600 transition-colors text-sm"
          >
            Ask About Our Genetics <ArrowRight size={16} />
          </button>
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
                  <span>Frozen semen from select bucks</span>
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