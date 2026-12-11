import { Animal } from '../types';
import data from '../data/for-sale-listings.json';

// For Sale listings come from data/for-sale-listings.json: one row per
// listing, so a future inventory sheet can be exported to that file (or
// fetched into this same shape) without touching the page. Rows that don't
// fit are skipped with a console warning rather than breaking /sale.

const TYPES: Animal['type'][] = ['Buck', 'Doe', 'Fawn', 'Semen'];
const STATUSES: Animal['status'][] = ['Available', 'Sold', 'Pending', 'Inquire'];
const CATEGORIES: Animal['category'][] = ['breeder-bucks', 'shooter-bucks', 'bred-does', 'open-does', 'semen'];
const REQUIRED = ['id', 'name', 'type', 'category', 'age', 'description', 'imageUrl', 'status'] as const;

export function parseListings(rows: unknown[]): Animal[] {
  const listings: Animal[] = [];
  for (const row of rows) {
    const r = (row ?? {}) as Record<string, unknown>;
    const text = (key: string) => (typeof r[key] === 'string' ? (r[key] as string).trim() : '');
    const missing = REQUIRED.filter((key) => !text(key));
    const type = text('type') as Animal['type'];
    const status = text('status') as Animal['status'];
    const category = text('category') as Animal['category'];
    if (missing.length || !TYPES.includes(type) || !STATUSES.includes(status) || !CATEGORIES.includes(category)) {
      console.warn('Skipping For Sale listing that does not fit', { row, missing });
      continue;
    }
    listings.push({
      id: text('id'),
      name: text('name'),
      type,
      category,
      age: text('age'),
      price: text('price') || undefined,
      description: text('description'),
      imageUrl: text('imageUrl'),
      imageFocus: text('imageFocus') || undefined,
      imageCaption: text('imageCaption') || undefined,
      status,
    });
  }
  return listings;
}

export const FOR_SALE_LISTINGS: Animal[] = parseListings(data.listings);
