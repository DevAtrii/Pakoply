/** 'art': every place on the board is a painting. 'names': big written names. */
export type TileLook = 'art' | 'names';
/** How loud the scenery is behind the road: all its colours, quieter, or strongly faded. */
export type Clarity = 'bright' | 'calm' | 'clear';

const file = (name: string): string => `${import.meta.env.BASE_URL}art/${name}.svg`;
/** The painting of a place, 240 x 180. The board covers its lowest quarter with the name and price. */
export const artOf = (place: string): string => file(place);
/** The hidden joke behind it: the same painting, moving, about 2.6 seconds long. */
export const jokeOf = (place: string): string => file(`${place}-egg`);
