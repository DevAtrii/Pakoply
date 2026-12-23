import type { Route } from './room';

const isPrivate = (address: string): boolean =>
  /^(10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(address) || /^(fe[89ab]|f[cd])/i.test(address) || address.endsWith('.local');

/** Home networks often give every device a public IPv6 address. The first half names the network. */
const sameNetwork = (a: string, b: string): boolean =>
  a === b || (a.includes(':') && b.includes(':') && a.split(':').slice(0, 4).join(':') === b.split(':').slice(0, 4).join(':'));

/**
 * Works out how a phone is connected from the route the browser actually chose.
 * Browsers cannot read the Wi-Fi name, so this is the honest signal available.
 */
export function classifyRoute(localType?: string, remoteType?: string, remoteAddress?: string | null, localAddress?: string | null): Route {
  if (!localType || !remoteType) return 'unknown';
  if (localType === 'relay' || remoteType === 'relay') return 'relay';
  if (remoteAddress && localAddress && sameNetwork(localAddress, remoteAddress)) return 'lan';
  if (remoteAddress) return isPrivate(remoteAddress) ? 'lan' : 'internet';
  if (localType === 'srflx' || remoteType === 'srflx') return 'internet';
  // Local addresses are often hidden by the browser and then show up as 'prflx'.
  return localType === 'host' || remoteType === 'host' ? 'lan' : 'unknown';
}

export async function readRoute(pc: RTCPeerConnection): Promise<Route> {
  const stats = await pc.getStats();
  const all = new Map<string, any>();
  stats.forEach((entry) => all.set(entry.id, entry));
  const entries = [...all.values()];
  const transport = entries.find((entry) => entry.type === 'transport' && entry.selectedCandidatePairId);
  const pair = transport
    ? all.get(transport.selectedCandidatePairId)
    : entries.find((entry) => entry.type === 'candidate-pair' && entry.state === 'succeeded' && (entry.nominated || entry.selected));
  if (!pair) return 'unknown';
  const local = all.get(pair.localCandidateId);
  const remote = all.get(pair.remoteCandidateId);
  return classifyRoute(local?.candidateType, remote?.candidateType, remote?.address, local?.address);
}
