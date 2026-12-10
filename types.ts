export interface Animal {
  id: string;
  name: string;
  type: 'Buck' | 'Doe' | 'Fawn' | 'Semen';
  age: string;
  price?: string;
  description: string;
  imageUrl: string;
  /** CSS object-position for the cropped card photo, e.g. "50% 15%". */
  imageFocus?: string;
  /** Short label shown on the photo, e.g. "Sire: HD". */
  imageCaption?: string;
  status: 'Available' | 'Sold' | 'Pending' | 'Inquire';
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  interest: string;
}

export interface VisitFormData {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  partySize: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
