import type { Card } from './types';

export const CARDS: Card[] = [
  { id: 'lahore-nihari', city: 'lahore', title: 'Nihari ke baad neend', text: 'Go back 2', mood: 'bad', effect: { do: 'step', by: -2 } },
  { id: 'lahore-dil', city: 'lahore', title: 'Lahori dil', text: 'Get Rs 800', mood: 'good', effect: { do: 'money', amount: 800 } },
  { id: 'lahore-patang', city: 'lahore', title: 'Patang kat gayi', text: 'Pay Rs 400', mood: 'bad', effect: { do: 'money', amount: -400 } },
  { id: 'lahore-smog', city: 'lahore', title: 'Smog', text: 'Next throw: one die', mood: 'bad', effect: { do: 'oneDie' } },
  { id: 'lahore-rasta', city: 'lahore', title: 'Ghalat rasta bataya', text: 'Go forward 3', mood: 'odd', effect: { do: 'step', by: 3 } },
  { id: 'lahore-mehmaan', city: 'lahore', title: 'Mehmaan aa gaye', text: 'Give everyone Rs 200', mood: 'bad', effect: { do: 'giveAll', amount: 200 } },

  { id: 'karachi-bijli', city: 'karachi', title: 'Bijli gayi', text: 'No Karachi rent for you, 1 round', mood: 'bad', effect: { do: 'noRent', city: 'karachi' } },
  { id: 'karachi-aloo', city: 'karachi', title: 'Biryani mein aloo', text: 'Get Rs 500', mood: 'good', effect: { do: 'money', amount: 500 } },
  { id: 'karachi-traffic', city: 'karachi', title: 'Traffic jam', text: 'Next throw is halved', mood: 'bad', effect: { do: 'halfRoll' } },
  { id: 'karachi-kashti', city: 'karachi', title: 'Gaari ab kashti', text: 'Go to the next Gate', mood: 'good', effect: { do: 'nextGate' } },
  { id: 'karachi-tanker', city: 'karachi', title: 'Water tanker', text: 'Pay Rs 600', mood: 'bad', effect: { do: 'money', amount: -600 } },
  { id: 'karachi-scene', city: 'karachi', title: 'Scene on hai', text: 'Everyone gives you Rs 200', mood: 'good', effect: { do: 'takeAll', amount: 200 } },

  { id: 'faisalabad-jugat', city: 'faisalabad', title: 'Jugat lag gayi', text: 'Pick a player, they pay Rs 300', mood: 'good', effect: { do: 'pickPayer', amount: 300 } },
  { id: 'faisalabad-order', city: 'faisalabad', title: 'Kapray ka order', text: 'Get Rs 1,000', mood: 'good', effect: { do: 'money', amount: 1000 } },
  { id: 'faisalabad-chakkar', city: 'faisalabad', title: 'Ghanta Ghar ka chakkar', text: 'Go forward 8', mood: 'odd', effect: { do: 'step', by: 8 } },
  { id: 'faisalabad-ulti', city: 'faisalabad', title: 'Jugat ulti par gayi', text: 'Pay the poorest Rs 300', mood: 'bad', effect: { do: 'payPoorest', amount: 300 } },
  { id: 'faisalabad-loom', city: 'faisalabad', title: 'Loom band', text: 'Pay Rs 500', mood: 'bad', effect: { do: 'money', amount: -500 } },
  { id: 'faisalabad-hans', city: 'faisalabad', title: 'Sab hans pare', text: 'Everyone gives you Rs 100', mood: 'good', effect: { do: 'takeAll', amount: 100 } },

  { id: 'multan-garmi', city: 'multan', title: 'Garmi 50 degree', text: 'AC bill: pay Rs 300', mood: 'bad', effect: { do: 'money', amount: -300 } },
  { id: 'multan-halwa', city: 'multan', title: 'Sohan halwa', text: 'Get Rs 700', mood: 'good', effect: { do: 'money', amount: 700 } },
  { id: 'multan-aam', city: 'multan', title: 'Aam ka season', text: 'Rs 150 for each place you own', mood: 'good', effect: { do: 'perPlace', amount: 150 } },
  { id: 'multan-aaram', city: 'multan', title: 'Aaram se, saien', text: 'Next turn: pick your number', mood: 'good', effect: { do: 'chooseDie' } },
  { id: 'multan-mehmaan', city: 'multan', title: 'Mehmaan nawazi', text: 'Next visitor is free, bank pays you double', mood: 'good', effect: { do: 'hostVisitor' } },
  { id: 'multan-aandhi', city: 'multan', title: 'Aandhi', text: 'Swap spots with someone', mood: 'odd', effect: { do: 'swapRandom' } },

  { id: 'islamabad-protocol', city: 'islamabad', title: 'Protocol guzar raha hai', text: 'Play again', mood: 'good', effect: { do: 'again' } },
  { id: 'islamabad-sector', city: 'islamabad', title: 'Sector bhool gaye', text: 'Go back 3', mood: 'bad', effect: { do: 'step', by: -3 } },
  { id: 'islamabad-file', city: 'islamabad', title: 'File atak gayi', text: 'Pay Rs 500', mood: 'bad', effect: { do: 'money', amount: -500 } },
  { id: 'islamabad-hike', city: 'islamabad', title: 'Margalla hike', text: 'Get Rs 400', mood: 'good', effect: { do: 'money', amount: 400 } },
  { id: 'islamabad-khali', city: 'islamabad', title: 'Shehar khali hai', text: 'Next rent is free', mood: 'good', effect: { do: 'freeRent' } },
  { id: 'islamabad-notice', city: 'islamabad', title: 'Notice aa gaya', text: 'Pay Rs 200 for each upgrade', mood: 'bad', effect: { do: 'perUpgrade', amount: -200 } },
];
export const cardById = (id: string): Card => CARDS.find((card) => card.id === id)!;
