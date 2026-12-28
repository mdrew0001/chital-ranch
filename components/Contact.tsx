import React, { useEffect, useState } from 'react';
import { CONTACT_INTENT_EVENT, ContactIntent } from './contactIntent';
import { ContactFormData } from '../types';
import { submitContactForm, HONEYPOT_FIELD_NAME } from '../services/submissionsService';
import { MapPin, Phone, Mail, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmailSuggestion, useEmailSuggestion } from './emailTypo';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    interest: 'General Inquiry'
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const emailHint = useEmailSuggestion(formData.email);

  // Other pages can open this form pre-filled (see contactIntent.ts).
  useEffect(() => {
    const onIntent = (e: Event) => {
      const { interest, message } = (e as CustomEvent<ContactIntent>).detail ?? {};
      setFormData(prev => ({
        ...prev,
        interest: interest ?? prev.interest,
        message: prev.message || message || '',
      }));
    };
    window.addEventListener(CONTACT_INTENT_EVENT, onIntent);
    return () => window.removeEventListener(CONTACT_INTENT_EVENT, onIntent);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // The hidden field is invisible to people, so anything in it means a bot.
    // Show the usual success state to give it no signal, but write nothing.
    if (honeypot !== '') {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    setStatus('submitting');
    const result = await submitContactForm(formData);

    if (!result.ok) {
      setErrorMessage(result.error ?? '');
      setStatus('error');
      return;
    }

    setStatus('success');
    setFormData({ name: '', email: '', phone: '', message: '', interest: 'General Inquiry' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <footer id="contact" className="bg-ranch-navy text-white pt-24 border-t-4 border-ranch-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-16">
          
          {/* Info Column */}
          <div>
            <div className="mb-8">
               <Link to="/" className="inline-block mb-6">
                <img src="/images/cr-fallow-logo-white.svg" alt="CR Fallow" width={110} height={96} className="h-24 w-auto" />
              </Link>
              <p className="text-slate-400 text-lg max-w-md">
                Quality chocolate fallow deer from proven Texas bloodlines. Dependable color, solid frames, and genetics built for South Texas conditions.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-ranch-gold mt-1" size={24} />
                <div>
                  <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Location</h4>
                  <p className="text-slate-300">1424 County Road 329<br />Floresville, TX 78114</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-ranch-gold mt-1" size={24} />
                <div>
                  <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Phone</h4>
                  <a href="tel:2102757107" className="text-slate-300 hover:text-white transition-colors">(210) 275-7107</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-ranch-gold mt-1" size={24} />
                <div>
                  <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Email</h4>
                  <a href="mailto:info@crfallow.com" className="text-slate-300 hover:text-white transition-colors">info@crfallow.com</a>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61577348841659"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CR Fallow on Facebook (Chital Ranch)"
                className="bg-slate-800 p-3 rounded-full hover:bg-ranch-gold transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div id="contact-form" className="scroll-mt-24 bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Ready to Talk?</h3>
            <p className="text-slate-400 mb-6">Contact us anytime to discuss herd goals, availability, or breeding plans.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <input 
                  type="text" 
                  placeholder="Name"
                  required
                  className="bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded focus:border-ranch-gold outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
                <div>
                  <input 
                    type="email" 
                    placeholder="Email"
                    required
                    className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded focus:border-ranch-gold outline-none"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    onBlur={emailHint.onBlur}
                  />
                  <EmailSuggestion
                    tone="dark"
                    suggestion={emailHint.suggestion}
                    onAccept={email => setFormData({...formData, email})}
                  />
                </div>
              </div>
              <input 
                type="tel" 
                placeholder="Phone"
                required
                className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded focus:border-ranch-gold outline-none"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <select 
                className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded focus:border-ranch-gold outline-none"
                value={formData.interest}
                onChange={e => setFormData({...formData, interest: e.target.value})}
              >
                <option>General Inquiry</option>
                <option>Buying Breeder Bucks</option>
                <option>Buying Shooter Bucks</option>
                <option>Buying Does</option>
                <option>Semen Sales</option>
              </select>
              <textarea 
                placeholder="How can we help you?"
                rows={4}
                required
                className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded focus:border-ranch-gold outline-none"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${HONEYPOT_FIELD_NAME}-contact`}>Company</label>
                <input
                  type="text"
                  id={`${HONEYPOT_FIELD_NAME}-contact`}
                  name={HONEYPOT_FIELD_NAME}
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={e => setHoneypot(e.target.value)}
                />
              </div>
              {status === 'error' && (
                <p role="alert" className="text-red-400 text-sm">{errorMessage}</p>
              )}
              <button 
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className={`w-full py-3 rounded font-bold uppercase tracking-wide transition-colors ${
                  status === 'success' ? 'bg-green-600 text-white' : 'bg-ranch-gold text-white hover:bg-amber-700'
                }`}
              >
                {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} CR Fallow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;