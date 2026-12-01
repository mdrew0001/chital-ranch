import React, { useEffect } from 'react';
import { openContact } from './contactIntent';

// crfallow.com/contact: the form itself lives in the site footer, so this
// page just introduces it and scrolls there.
const ContactPage: React.FC = () => {
  useEffect(() => {
    const t = window.setTimeout(() => openContact(), 50);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section className="pt-32 pb-12 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-serif font-bold text-ranch-navy mb-4">Contact CR Fallow</h1>
        <p className="text-slate-600">
          Call us at <a href="tel:+12102757107" className="text-ranch-gold font-bold">(210) 275-7107</a> or
          send a message with the form below. We'll get back to you promptly.
        </p>
      </div>
    </section>
  );
};

export default ContactPage;
