import { linkTo } from './protocol';

let address = $state('');

/** This computer's address changes with every Wi-Fi, so the QR code keeps asking for it. Only while running locally. */
if (import.meta.env.DEV) {
  const ask = (): void => void fetch('/__lan', { cache: 'no-store' }).then((answer) => answer.text()).then((text) => (address = text), () => {});
  ask();
  setInterval(ask, 3000);
}

export const joinLink = (code: string): string => linkTo(code, location.href, address);
