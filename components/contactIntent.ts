// Lets any page open the contact form in the site footer, optionally
// pre-filled (for example "Inquire Interest" on a specific animal).

export interface ContactIntent {
  interest?: string;
  message?: string;
}

export const CONTACT_INTENT_EVENT = 'crfallow:contact-intent';

export const openContact = (intent: ContactIntent = {}) => {
  window.dispatchEvent(new CustomEvent<ContactIntent>(CONTACT_INTENT_EVENT, { detail: intent }));
  // Scroll to the form itself: on phones it sits well below the top of the footer.
  const target = document.getElementById('contact-form') ?? document.getElementById('contact');
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// Maps an animal type on the For Sale page to a contact form "interest" option.
export const interestForAnimalType = (type: string): string => {
  switch (type) {
    case 'Buck':
      return 'Buying Breeder Bucks';
    case 'Doe':
      return 'Buying Does';
    case 'Semen':
      return 'Semen Sales';
    default:
      return 'General Inquiry';
  }
};
