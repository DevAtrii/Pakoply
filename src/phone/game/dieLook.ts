import type { DiceSkinId } from '../../content/dice';

export interface DieLook {
  /** Lit, middle and dark side. */
  sides: [string, string, string];
  pip: string;
  /** Painted frame on each side. */
  trim: string;
}
/** Flat versions of the 3D dice, close enough to recognise. */
export const DIE_LOOKS: Record<DiceSkinId, DieLook> = {
  'lahore-patang': { sides: ['#ffe066', '#ff6b9d', '#3aa7ff'], pip: '#3b1053', trim: '#ffffff' },
  'lahore-eent': { sides: ['#e07a52', '#c4552f', '#9c3c1e'], pip: '#ffe9d2', trim: '#f0a882' },
  'lahore-paan': { sides: ['#5fd068', '#2fa648', '#1b7a33'], pip: '#fff3da', trim: '#b4f0a0' },
  'karachi-sheesha': { sides: ['#b9f6f0', '#63d5d9', '#2fa3b8'], pip: '#0b3a55', trim: '#ffffff' },
  'karachi-chrome': { sides: ['#f4f7fb', '#b8c4d2', '#8494a8'], pip: '#e4382b', trim: '#f7a81b' },
  'karachi-degh': { sides: ['#f0c060', '#cf9030', '#a0661a'], pip: '#4a1d08', trim: '#ffe6a8' },
  'faisalabad-kapra': { sides: ['#ff8fc0', '#e5408b', '#b02468'], pip: '#fff3da', trim: '#ffd84d' },
  'faisalabad-ghanta': { sides: ['#fffaf0', '#f0dfbb', '#d3b981'], pip: '#14110f', trim: '#e4382b' },
  'faisalabad-dhaga': { sides: ['#ffc94d', '#f7a81b', '#c97c08'], pip: '#2a5bd7', trim: '#fff3da' },
  'multan-neeli': { sides: ['#ffffff', '#dcecff', '#b0cdf5'], pip: '#1746b8', trim: '#17a3b8' },
  'multan-aam': { sides: ['#ffd23f', '#ffab1f', '#ee7a10'], pip: '#1f7a35', trim: '#fff0a8' },
  'multan-mitti': { sides: ['#e8a070', '#cc7a48', '#a55a2c'], pip: '#fff3da', trim: '#f7cfae' },
  'islamabad-marble': { sides: ['#ffffff', '#e4e8ee', '#c2cad6'], pip: '#1fa35a', trim: '#cfd6e0' },
  'islamabad-pine': { sides: ['#e6bd85', '#c8945a', '#a06d38'], pip: '#1b4d2b', trim: '#f4d9b0' },
  'islamabad-file': { sides: ['#d8c49a', '#bfa673', '#9a8250'], pip: '#c2203a', trim: '#f4e8c8' },
};
