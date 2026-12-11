import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { BREEDERS } from './breeders';
import { SALE_CATEGORIES } from '../services/saleCategories';
import VideoCarousel from './VideoCarousel';
import FeaturedBuckVideo from './FeaturedBuckVideo';

const Hero: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[88vh] md:h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.jpg"
            alt="South Texas Ranch Sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ranch-navy/70 via-ranch-navy/40 to-ranch-navy/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 mt-10 md:mt-16">
          <h2 className="text-ranch-gold uppercase tracking-[0.3em] text-sm md:text-base font-bold mb-4 md:mb-6 animate-fade-in-up">
            South Texas
          </h2>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-4 md:mb-8 leading-tight drop-shadow-2xl">
            CR Fallow
          </h1>
          <p className="text-xl md:text-3xl text-ranch-gold font-serif italic mb-6 md:mb-8">
            Chocolate Fallow Deer
          </p>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
            Breeder bucks, bred does and semen from proven Texas bloodlines.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/sale"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ranch-gold text-white font-bold uppercase tracking-wider hover:bg-amber-700 transition-colors rounded shadow-lg"
            >
              See Deer For Sale <ArrowRight size={18} />
            </Link>
            <div className="flex gap-3 sm:gap-4">
              <a
                href="tel:+12102757107"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-4 bg-white text-ranch-navy text-sm sm:text-base font-bold uppercase sm:tracking-wider hover:bg-slate-100 transition-colors rounded shadow-lg whitespace-nowrap"
              >
                <Phone size={18} /> Call (210) 275-7107
              </a>
              <a
                href="sms:+12102757107"
                className="md:hidden inline-flex items-center justify-center gap-2 px-4 py-4 bg-white/15 border border-white/70 text-white text-sm sm:text-base font-bold uppercase sm:tracking-wider hover:bg-white/25 transition-colors rounded shadow-lg whitespace-nowrap"
              >
                <MessageSquare size={18} /> Text us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What matters first: the breeder bucks, then what's for sale. */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-ranch-gold font-bold uppercase tracking-widest text-sm">Our Breeders</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ranch-navy mt-2">The Bucks Behind Our Deer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {BREEDERS.map((buck, i) => (
              <Link
                key={buck.slug}
                to={`/breeders#${buck.slug}`}
                className={`group bg-slate-50 rounded-xl overflow-hidden shadow-md border ${i === 0 ? 'border-ranch-gold border-2' : 'border-slate-200'} flex flex-row sm:flex-col hover:shadow-xl transition-shadow`}
              >
                <div className="relative w-36 min-h-[7rem] sm:w-full sm:aspect-[4/3] flex-shrink-0 overflow-hidden">
                  <img
                    src={buck.image}
                    alt={buck.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${buck.focus} group-hover:scale-105 transition-transform duration-500`}
                  />
                  {buck.caption && (
                    <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">{buck.caption}</span>
                  )}
                </div>
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{buck.role}</span>
                  <h3 className="text-2xl font-serif font-bold text-ranch-navy group-hover:text-ranch-gold transition-colors">{buck.name}</h3>
                  {buck.pedigree && <p className="text-ranch-gold font-bold text-sm">{buck.pedigree}</p>}
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/breeders" className="group inline-flex items-center gap-2 text-ranch-navy font-bold uppercase tracking-wide border-b-2 border-ranch-gold pb-1 hover:text-ranch-gold transition-colors">
              Meet Our Breeders <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-ranch-gold font-bold uppercase tracking-widest text-sm">Deer For Sale</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ranch-navy mt-2">What Are You Looking For?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SALE_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={c.path}
                className="flex items-center justify-between bg-white rounded-lg border border-slate-200 shadow-sm px-5 py-4 font-bold text-ranch-navy hover:border-ranch-gold hover:text-ranch-gold transition-colors"
              >
                {c.label} <ChevronRight size={20} className="text-ranch-gold" />
              </Link>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-5">Pricing on request. Call or message us anytime.</p>
        </div>
      </section>

      {/* Featured Buck Video */}
      <FeaturedBuckVideo />

      {/* Short welcome */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-ranch-navy mb-5">
            Consistent Quality, <span className="text-ranch-gold italic">Proven Genetics</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            We raise chocolate fallow deer with dependable color, solid frames and easy temperaments, built on respected
            Texas bloodlines, for breeding programs and hunting ranches alike.
          </p>
          <Link to="/about" className="group mt-6 inline-flex items-center gap-2 text-ranch-navy font-bold uppercase tracking-wide border-b-2 border-ranch-gold pb-1 hover:text-ranch-gold transition-colors">
            Learn More About Us <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
        </div>
      </section>

      {/* Video Carousel */}
      <VideoCarousel />

      {/* Bottom CTA */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-ranch-navy mb-4">Ready to Get Started?</h2>
          <p className="text-slate-600 mb-8">See what's available or schedule a visit to the ranch.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/sale"
              className="px-10 py-4 bg-ranch-gold text-white font-bold uppercase tracking-wider hover:bg-amber-700 transition-all duration-300 rounded shadow-lg transform hover:-translate-y-1"
            >
              View Available Stock
            </Link>
            <Link
              to="/visit"
              className="px-10 py-4 bg-ranch-navy text-white font-bold uppercase tracking-wider hover:bg-slate-800 transition-all duration-300 rounded shadow-lg transform hover:-translate-y-1"
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
