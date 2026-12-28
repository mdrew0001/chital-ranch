// The Deer For Sale pages, in menu order. Each listing in
// data/for-sale-listings.json names its page in `category`. A page with no
// listings still shows, with a "contact us for current availability" note,
// rather than invented animals.

export type SaleCategoryId = 'breeder-bucks' | 'shooter-bucks' | 'bred-does' | 'open-does' | 'semen';

export interface SaleCategory {
  id: SaleCategoryId;
  label: string;
  path: string;
  blurb: string;
  image: string;
  imageFocus?: string;
  interest: string;
  emptyText: string;
  /** Optional line shown above the listings, e.g. what the listed prices cover. */
  priceNote?: string;
}

export const SALE_CATEGORIES: SaleCategory[] = [
  {
    id: 'breeder-bucks',
    label: 'Breeder Bucks',
    path: '/sale/breeder-bucks',
    blurb: 'Our breeder bucks, each with his pedigree. Ask which bucks are available this season.',
    // Droptine Studios' side-on photo of HD. The tile is wider than the photo,
    // so aim the crop high to keep his full antlers and head in frame.
    image: '/images/hd-droptine.jpg',
    imageFocus: '50% 25%',
    interest: 'Buying Breeder Bucks',
    emptyText: 'Breeder bucks change through the season. Contact us for current availability.',
  },
  {
    id: 'shooter-bucks',
    label: 'Shooter Bucks',
    path: '/sale/shooter-bucks',
    blurb: 'Tag bucks for hunting ranches: 3-year-olds ready to go.',
    image: '/images/bucks-water.jpg',
    interest: 'Buying Shooter Bucks',
    emptyText: "We don't have any shooter bucks available right now. Please call us about availability.",
  },
  {
    id: 'bred-does',
    label: 'Bred Does',
    path: '/sale/bred-does',
    blurb: 'Does bred to our breeder bucks. Each listing names the buck she is bred to.',
    image: '/images/does-pasture.jpg',
    interest: 'Buying Does',
    emptyText: 'Contact us for current availability of bred does.',
    priceNote: 'Prices shown are starting prices for our baseline bred does. Pedigreed does bred to these bucks are priced higher.',
  },
  {
    id: 'open-does',
    label: 'Open Does',
    path: '/sale/open-does',
    blurb: 'Open does for your own program, in chocolate and other colors.',
    image: '/images/does-pond.jpg',
    imageFocus: '45% 50%',
    interest: 'Buying Does',
    emptyText: 'Contact us for current availability of open does.',
  },
  {
    id: 'semen',
    label: 'Semen Straws',
    path: '/sale/semen',
    blurb: 'Frozen straws, including Snickers: add our genetics without moving live animals.',
    image: '/images/buck-front.png',
    interest: 'Semen Sales',
    emptyText: 'Contact us for current availability of semen straws.',
  },
];

export const saleCategoryById = (id: string): SaleCategory | undefined =>
  SALE_CATEGORIES.find((c) => c.id === id);
