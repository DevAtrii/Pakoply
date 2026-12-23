import type { City, CityId, SpecialId } from './types';

export const CITIES: Record<CityId, City> = {
  lahore: { id: 'lahore', name: 'Lahore', color: '#e4382b', buildings: ['Thela', 'Dhaba', 'Food Street'] },
  karachi: { id: 'karachi', name: 'Karachi', color: '#2a5bd7', buildings: ['Bun Kabab Stall', 'Flat', 'Sea-view Tower'] },
  faisalabad: { id: 'faisalabad', name: 'Faisalabad', color: '#f7a81b', buildings: ['Khaddi', 'Karkhana', 'Textile Mill'] },
  multan: { id: 'multan', name: 'Multan', color: '#17a3b8', buildings: ['Aam ka Thela', 'Aam ka Bagh', 'Haveli'] },
  islamabad: { id: 'islamabad', name: 'Islamabad', color: '#1fa35a', buildings: ['Khokha', 'Cafe', 'Farmhouse'] },
};
export const CITY_IDS = Object.keys(CITIES) as CityId[];

export const SPECIALS: Record<SpecialId, { name: string; text: string }> = {
  chai: { name: 'Chai Dhaba', text: 'Rest and get Rs 300' },
  naka: { name: 'Police Naka', text: 'Pick a paper' },
  loadshedding: { name: 'Load Shedding', text: 'No rent for one round' },
  rishta: { name: 'Rishta Aunty', text: 'Everyone gives you Rs 200' },
  committee: { name: 'Committee', text: 'Everyone puts in Rs 300' },
};
export const SPECIAL_IDS = Object.keys(SPECIALS) as SpecialId[];
