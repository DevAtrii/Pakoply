export const VEHICLES = [
  { id: 'rickshaw', label: 'Rickshaw' },
  { id: 'chingchi', label: 'Chingchi' },
  { id: 'phatphati', label: 'Phatphati' },
  { id: 'truck', label: 'Phool Truck' },
  { id: 'gaari', label: 'Purani Gaari' },
  { id: 'tonga', label: 'Tonga' },
  { id: 'gadha', label: 'Gadha Gaari' },
  { id: 'charpai', label: 'Charpai' },
  { id: 'chappal', label: 'Chappal' },
  { id: 'lota', label: 'Lota' },
  { id: 'cooker', label: 'Pressure Cooker' },
  { id: 'markhor', label: 'Markhor' },
] as const;

export type VehicleId = (typeof VEHICLES)[number]['id'];

export const isVehicle = (value: unknown): value is VehicleId =>
  VEHICLES.some((vehicle) => vehicle.id === value);

/** Pre-filled so nobody has to type. */
export const FUNNY_NAMES = [
  'Chai Commander', 'Plot Wala', 'Biryani Boss', 'Signal Tor', 'Udhaar Khan', 'Laddu Seth',
  'Paratha Pilot', 'Jugaar Master', 'Samosa Queen', 'Kal Pakka', 'Bas 5 Minute', 'File Gum',
];
