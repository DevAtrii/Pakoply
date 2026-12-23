export type CityId = 'lahore' | 'karachi' | 'faisalabad' | 'multan' | 'islamabad';
export type Tier = 'cheap' | 'middle' | 'premium';
export type SpecialId = 'chai' | 'naka' | 'loadshedding' | 'rishta' | 'committee';

export interface City {
  id: CityId;
  /** Hinglish, as shown on the board. */
  name: string;
  /** Main colour of this city's tiles, deeds and signs. */
  color: string;
  /** Building names for levels 1, 2 and 3. */
  buildings: [string, string, string];
}

export interface Place {
  id: string;
  city: CityId;
  name: string;
  tier: Tier;
  price: number;
}

export type Tile =
  | { kind: 'gate'; city: CityId }
  | { kind: 'place'; city: CityId; place: string }
  | { kind: 'special'; city: CityId; special: SpecialId };

export type Effect =
  | { do: 'money'; amount: number }
  | { do: 'step'; by: number }
  | { do: 'nextGate' }
  | { do: 'giveAll'; amount: number }
  | { do: 'takeAll'; amount: number }
  | { do: 'payPoorest'; amount: number }
  /** The player picks someone, who pays them. */
  | { do: 'pickPayer'; amount: number }
  | { do: 'perPlace'; amount: number }
  | { do: 'perUpgrade'; amount: number }
  /** Next throw uses one die. */
  | { do: 'oneDie' }
  /** Next throw counts for half, rounded up. */
  | { do: 'halfRoll' }
  /** On the next turn the player picks any number from 1 to 6 instead of throwing. */
  | { do: 'chooseDie' }
  /** The player's own places in this city collect nothing for one round. */
  | { do: 'noRent'; city: CityId }
  /** The next rent this player owes is free. */
  | { do: 'freeRent' }
  /** The next visitor pays nothing and the bank pays the owner double. */
  | { do: 'hostVisitor' }
  | { do: 'swapRandom' }
  | { do: 'again' };

export interface Card {
  id: string;
  city: CityId;
  /** Hinglish title on the card. */
  title: string;
  /** Very short English line, for example "Go back 2". */
  text: string;
  /** Good, bad or mixed news. Picks the colour and sound. */
  mood: 'good' | 'bad' | 'odd';
  effect: Effect;
}
