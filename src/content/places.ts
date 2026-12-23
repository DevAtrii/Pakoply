import type { CityId, Place, Tier } from './types';

/** Real, well-known areas. Mosques, shrines and Mazar-e-Quaid are never for sale, so they are not here. */
const NAMES: Record<CityId, Record<Tier, string[]>> = {
  lahore: {
    cheap: ['Anarkali Bazaar', 'Ichhra Bazaar', 'Lakshmi Chowk', 'Nawaz Sharif Park'],
    middle: ['Liberty Market', 'Jalo Park', 'Shalimar Bagh', 'Lahore Chidiya Ghar'],
    premium: ['Shahi Qila', 'Gaddafi Stadium', 'Packages Mall', 'Defence'],
  },
  karachi: {
    cheap: ['Lalukhet', 'Empress Market', 'Keamari', 'Lea Market'],
    middle: ['Burns Road', 'Saddar', 'Tariq Road', 'Zainab Market'],
    premium: ['Clifton', 'Sea View', 'Do Darya', 'I.I. Chundrigar Road'],
  },
  faisalabad: {
    cheap: ['Jhang Bazaar', 'Chiniot Bazaar', 'Aminpur Bazaar', 'Karkhana Bazaar'],
    middle: ['Rail Bazaar', 'Susan Road', 'Gatwala Park', 'Jinnah Garden'],
    premium: ['Ghanta Ghar', 'D Ground', 'Kohinoor City', 'Iqbal Stadium'],
  },
  multan: {
    cheap: ['Haram Gate', 'Bohar Gate', 'Ghalla Mandi', 'Chungi No. 9'],
    middle: ['Hussain Agahi', 'Gulgasht Colony', 'Ghanta Ghar Chowk', 'Shah Shams Park'],
    premium: ['Qila Kohna', 'Multan Cantt', 'Bosan Road', 'Multan Cricket Stadium'],
  },
  islamabad: {
    cheap: ['Aabpara', 'Karachi Company', 'Itwar Bazaar', 'Faizabad'],
    middle: ['Jinnah Super', 'Super Market', 'Lok Virsa', 'Rawal Dam'],
    premium: ['Blue Area', 'Centaurus', 'Daman-e-Koh', 'E-7'],
  },
};
const PRICES: Record<Tier, number[]> = {
  cheap: [1200, 1400, 1600, 1800],
  middle: [2200, 2500, 2800, 3200],
  premium: [3800, 4200, 4600, 5000],
};

export const PLACES: Place[] = Object.entries(NAMES).flatMap(([city, tiers]) =>
  Object.entries(tiers).flatMap(([tier, names]) =>
    names.map((name, index) => ({
      id: `${city}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`,
      city: city as CityId,
      name,
      tier: tier as Tier,
      price: PRICES[tier as Tier][index],
    })),
  ),
);
const byId = new Map(PLACES.map((place) => [place.id, place]));
export function placeById(id: string): Place {
  const place = byId.get(id);
  if (!place) throw new Error(`No place ${id}`);
  return place;
}
