import { util } from 'peerjs';

/**
 * Relay details come from build-time variables, never from this repo. They still end up in
 * the published page, as all browser relay logins do, so use a free account with a usage cap.
 */
export function iceConfig(): RTCConfiguration {
  const base = util.defaultConfig as RTCConfiguration;
  const urls = (import.meta.env.VITE_TURN_URLS as string | undefined)?.split(',').map((url) => url.trim()).filter(Boolean);
  const own: RTCIceServer[] = urls?.length
    ? [{ urls, username: import.meta.env.VITE_TURN_USER, credential: import.meta.env.VITE_TURN_PASS }]
    : [];
  // A second address book besides the one PeerJS brings, in case that one is blocked.
  return { ...base, iceServers: [...own, { urls: 'stun:stun.cloudflare.com:3478' }, ...(base.iceServers ?? [])] };
}
