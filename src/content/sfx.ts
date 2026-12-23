/** Every sound except the vehicles. The id is also the file name in public/sfx/<group>/<id>.mp3. */
export const SFX = {
  ui: ['tap', 'confirm', 'back', 'error', 'toggle', 'tick', 'open', 'close', 'focus', 'join', 'leave', 'turn', 'crown', 'start'],
  dice: ['shake', 'throw', 'hit-wood', 'hit-stone', 'hit-glass', 'land', 'bigroll'],
  move: ['hop', 'gate', 'whoosh'],
  pain: ['note-rip', 'wallet-sob', 'drain', 'thud', 'tabahi'],
  reward: ['riffle', 'count', 'coins', 'cash-slam', 'streak1', 'streak2', 'streak3'],
  property: ['stamp', 'shutter', 'build', 'levelup', 'cityfull', 'sold'],
  tension: ['heartbeat', 'qabza', 'padlock', 'doorslam', 'clock'],
  trade: ['freeze', 'offer', 'handshake', 'reject', 'hammer', 'crow'],
  special: ['whistle', 'power-off', 'power-on', 'chai', 'bangles', 'wheel', 'wheel-stop', 'card', 'paper'],
  react: ['tamatar', 'phool', 'taali', 'chappal'],
  end: ['victory', 'cheer', 'sad'],
} as const;
export type SfxGroup = keyof typeof SFX;
export type SfxId = (typeof SFX)[SfxGroup][number];

/** Background music is one loop per board: public/music/<board id>.mp3, plus this one for the lobby. */
export const LOBBY_MUSIC = 'lobby';
