import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { openContact } from './contactIntent';
import { FOR_SALE_LISTINGS } from '../services/forSaleListings';
import { SALE_CATEGORIES, SaleCategory } from '../services/saleCategories';
import { Animal } from '../types';
import { BREEDERS } from './breeders';

// Deer For Sale. /sale is a short hub: one tile per category, bucks first.
// Each category has its own page (/sale/breeder-bucks, ...), so nobody has to
// find a filter or scroll past everything else to get to what they want.

// Bloodlines named in the breeding-program message. A message, not an
// inventory: name lines, not individual bucks, and keep "and more" since this
// isn't everything we have. Don't overstate.
const BLOODLINES = ['American Made', 'Big Wig', 'Spanky', 'Grim', 'Avalanche', 'Snickers'];

const listingsFor = (category: SaleCategory['id']) => FOR_SALE_LISTINGS.filter((a) => a.category === category);

/** Pills linking every category page; scrolls sideways on phones. */
const CategoryTabs: React.FC = () => (
  <div className="bg-white border-b border-slate-200 sticky top-[72px] z-30 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
      <NavLink
        to="/sale"
        end
        className={({ isActive }) =>
          `px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
            isActive ? 'bg-ranch-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`
        }
      >
        All
      </NavLink>
      {SALE_CATEGORIES.map((c) => (
        <NavLink
          key={c.id}
          to={c.path}
          className={({ isActive }) =>
            `px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              isActive ? 'bg-ranch-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`
          }
        >
          {c.label}
        </NavLink>
      ))}
    </div>
  </div>
);

const ListingCard: React.FC<{ animal: Animal; interest: string }> = ({ animal, interest }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-100 flex flex-row md:flex-col">
    <div className="relative w-36 sm:w-48 md:w-full min-h-[9rem] md:h-60 flex-shrink-0 overflow-hidden">
      <img
        src={animal.imageUrl}
        alt={animal.name}
        loading="lazy"
        className="w-full h-full object-cover"
        style={animal.imageFocus ? { objectPosition: animal.imageFocus } : undefined}
      />
      {animal.imageCaption && (
        <span className="absolute bottom-2 left-2 bg-black/65 text-white text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
          {animal.imageCaption}
        </span>
      )}
      {animal.status !== 'Available' && (
        <span
          className={`absolute top-2 right-2 px-2 py-1 rounded text-[10px] md:text-xs font-bold uppercase ${
            animal.status === 'Pending' ? 'bg-yellow-500 text-black' : animal.status === 'Sold' ? 'bg-red-600 text-white' : 'bg-ranch-navy text-white'
          }`}
        >
          {animal.status}
        </span>
      )}
    </div>
    <div className="p-4 md:p-6 flex-1 flex flex-col min-w-0">
      <h3 className="text-lg md:text-2xl font-bold font-serif text-ranch-navy leading-tight">{animal.name}</h3>
      {animal.price && <p className="text-ranch-gold font-bold text-sm md:text-base mt-1">{animal.price}</p>}
      <p className="text-slate-600 text-sm mt-2 leading-relaxed flex-1">{animal.description}</p>
      <button
        type="button"
        onClick={() =>
          openContact({
            interest,
            message: `I'm interested in ${animal.name}. Please send details and availability.`,
          })
        }
        className="mt-3 md:mt-5 inline-flex items-center justify-center gap-2 w-full bg-ranch-navy text-white py-2.5 md:py-3 rounded hover:bg-slate-800 transition-colors text-xs md:text-sm font-bold uppercase tracking-wider"
      >
        Inquire <ArrowRight size={16} />
      </button>
    </div>
  </div>
);

/** Breeder Bucks page: the featured-bucks layout, one card per buck. */
const FeaturedBucks: React.FC<{ interest: string }> = ({ interest }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
    {BREEDERS.map((buck) => (
      <div key={buck.slug} className="bg-ranch-navy text-white rounded-xl overflow-hidden shadow-xl flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={buck.image} alt={buck.alt} loading="lazy" className={`w-full h-full object-cover ${buck.focus}`} />
          {buck.caption && (
            <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">{buck.caption}</span>
          )}
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-start gap-3">
            <h3 className="text-2xl font-serif font-bold text-ranch-gold">{buck.name}</h3>
            <span className="bg-slate-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">{buck.role}</span>
          </div>
          {buck.pedigree && <p className="text-slate-300 text-sm">{buck.aka ? `${buck.aka} · ` : ''}{buck.pedigree}</p>}
          <ul className="space-y-1.5 text-slate-300 text-sm mt-4 mb-5">
            {buck.points.map((point) => (
              <li key={point} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ranch-gold rounded-full flex-shrink-0" /> {point}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              openContact({
                interest,
                message: `I'm interested in ${buck.name}. Is he, or a buck out of him, available?`,
              })
            }
            className="mt-auto inline-flex items-center justify-center gap-2 w-full bg-ranch-gold text-white py-3 rounded hover:bg-amber-700 transition-colors text-sm font-bold uppercase tracking-wider"
          >
            Ask about {buck.name} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    ))}
  </div>
);

/** A reminder on every sale page that the herd carries more than the bucks shown. */
const BloodlinesStrip: React.FC = () => (
  <section className="py-10 bg-white border-t border-slate-200">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-xl md:text-2xl font-serif font-bold text-ranch-navy">Genetics in Our Herd</h2>
      <p className="text-slate-600 mt-2 mb-4">Our herd carries genetics from many respected lines, including:</p>
      <ul className="flex flex-wrap justify-center gap-2" aria-label="Bloodlines in our herd">
        {BLOODLINES.map((line) => (
          <li key={line} className="px-4 py-1.5 rounded-full border border-ranch-gold/60 text-ranch-gold text-sm font-bold">{line}</li>
        ))}
        <li className="px-4 py-1.5 text-slate-400 text-sm italic">and more</li>
      </ul>
    </div>
  </section>
);

const SaleHeader: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="bg-ranch-navy py-10 md:py-14 text-center px-4">
    <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">{title}</h1>
    <p className="text-slate-300 mt-3 max-w-2xl mx-auto">{text}</p>
  </div>
);

const ContactBand: React.FC = () => (
  <section className="bg-ranch-gold py-10">
    <div className="max-w-4xl mx-auto px-4 text-center text-white">
      <h2 className="text-2xl font-bold font-serif mb-3">Ready to Talk?</h2>
      <p className="mb-6">Call or message us about availability, pairings or a visit.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a href="tel:+12102757107" className="inline-block bg-white text-ranch-gold px-8 py-3 rounded font-bold uppercase hover:bg-slate-100 transition-colors">
          Call (210) 275-7107
        </a>
        <button type="button" onClick={() => openContact()} className="inline-block border-2 border-white text-white px-8 py-3 rounded font-bold uppercase hover:bg-white/10 transition-colors">
          Send a Message
        </button>
      </div>
    </div>
  </section>
);

/** One Deer For Sale category page. */
export const SaleCategoryPage: React.FC<{ category: SaleCategory }> = ({ category }) => {
  const listings = listingsFor(category.id);
  return (
    <div className="pt-20">
      <SaleHeader title={category.label} text={category.blurb} />
      <CategoryTabs />
      <section className="py-10 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {category.id === 'breeder-bucks' ? (
            <FeaturedBucks interest={category.interest} />
          ) : listings.length === 0 ? (
            <div className="max-w-xl mx-auto text-center bg-white rounded-xl border border-slate-200 shadow-sm p-8">
              <p className="text-lg text-slate-700">{category.emptyText}</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a href="tel:+12102757107" className="bg-ranch-gold text-white px-6 py-3 rounded font-bold uppercase tracking-wide hover:bg-amber-700 transition-colors text-sm">
                  Call (210) 275-7107
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openContact({
                      interest: category.interest,
                      message: `I'm looking for ${category.label.toLowerCase()}. What do you have available?`,
                    })
                  }
                  className="bg-ranch-navy text-white px-6 py-3 rounded font-bold uppercase tracking-wide hover:bg-slate-800 transition-colors text-sm"
                >
                  Ask About Availability
                </button>
              </div>
            </div>
          ) : (
            <>
            {category.priceNote && (
              <div className="mb-6 md:mb-8 bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <p className="text-slate-700 text-sm md:text-base flex-1">{category.priceNote}</p>
                <button
                  type="button"
                  onClick={() =>
                    openContact({
                      interest: category.interest,
                      message: `I'd like details and pricing on your ${category.label.toLowerCase()}.`,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-ranch-navy text-white px-5 py-2.5 rounded hover:bg-slate-800 transition-colors text-xs md:text-sm font-bold uppercase tracking-wider whitespace-nowrap"
                >
                  Ask for Details <ArrowRight size={16} />
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {listings.map((animal) => (
                <ListingCard key={animal.id} animal={animal} interest={category.interest} />
              ))}
            </div>
            </>
          )}
        </div>
      </section>
      <BloodlinesStrip />
      <ContactBand />
    </div>
  );
};

/** /sale: the category hub. */
const ForSale: React.FC = () => {
  return (
    <div className="pt-20">
      <SaleHeader
        title="Deer For Sale"
        text="Chocolate fallow from proven Texas bloodlines. Pick what you're looking for."
      />
      <CategoryTabs />

      <section className="py-10 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {SALE_CATEGORIES.map((c) => {
            const count = c.id === 'breeder-bucks' ? BREEDERS.length : listingsFor(c.id).length;
            return (
              <Link
                key={c.id}
                to={c.path}
                className="group bg-white rounded-xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-shadow flex flex-row sm:flex-col"
              >
                <div className="w-32 sm:w-full min-h-[7rem] sm:h-48 flex-shrink-0 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={c.imageFocus ? { objectPosition: c.imageFocus } : undefined}
                  />
                </div>
                <div className="p-4 md:p-6 flex-1 flex flex-col">
                  <h2 className="text-xl md:text-2xl font-serif font-bold text-ranch-navy group-hover:text-ranch-gold transition-colors">{c.label}</h2>
                  <p className="text-slate-600 text-sm mt-1 flex-1">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center text-ranch-gold font-bold uppercase text-xs tracking-wider">
                    {count > 0 ? 'View listings' : 'Ask about availability'} <ChevronRight size={16} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Breeding program */}
      <section className="py-14 md:py-20 bg-ranch-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-ranch-gold uppercase tracking-widest text-sm font-bold">Our Breeding Program</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2 mb-5">Deep Genetics, Real Options</h2>
          <ul className="flex flex-wrap justify-center gap-2 mb-6" aria-label="Bloodlines in our herd">
            {BLOODLINES.map((line) => (
              <li key={line} className="px-4 py-1.5 rounded-full border border-ranch-gold/60 text-ranch-gold text-sm font-bold">{line}</li>
            ))}
            <li className="px-4 py-1.5 text-slate-400 text-sm italic">and more</li>
          </ul>
          <Link
            to="/breeders"
            className="inline-flex items-center gap-2 bg-ranch-gold text-white px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-amber-600 transition-colors text-sm"
          >
            Meet Our Breeders <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <ContactBand />
    </div>
  );
};

export default ForSale;
