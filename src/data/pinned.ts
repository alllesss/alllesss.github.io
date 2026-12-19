// The pinned cards at the top of the home page: what's happening now.
//
// - Set `show: false` to hide a card, or delete it.
// - `until` (optional, YYYY-MM-DD) hides the card automatically after that day.
//   The site is static, so this takes effect at the next build/deploy after that date.
// - `live: true` gives the card the orange "on now" treatment.
// - `short` (optional) is a shorter text used on phones, where the cards sit side by side.
// - `brand: 'steam'` dresses the card in Steam's colours with the Steam logo.
//
// When ESHRAQ launches on Steam, change the second card to something like:
//   { brand: 'steam', status: 'Out now', title: 'ESHRAQ on Steam, in Early Access',
//     text: 'Play it now.', link: { href: 'https://store.steampowered.com/app/…', label: 'Open on Steam' } }

export interface Pinned {
  show?: boolean;
  until?: string;
  live?: boolean;
  brand?: 'steam';
  status: string;
  title: string;
  text: string;
  short?: string;
  link: { href: string; label: string };
}

export const pinned: Pinned[] = [
  {
    until: '2027-02-07',
    status: 'Coming up',
    title: 'E2-E4 by FTW, Geneva',
    text: 'The Game · 14 Jan – 7 Feb 2027',
    short: '14 Jan – 7 Feb 2027',
    link: { href: '/2026-12-15-Walkthrough-Ch01-Caravanserai/#coming-soon', label: 'Details' },
  },
  {
    until: '2027-02-27',
    status: 'Coming up',
    title: 'Reboot Required, Amsterdam',
    text: 'Upstream Gallery · The first two chapters · 16\u00a0Jan\u00a0\u2060–\u2060\u00a027\u00a0Feb\u00a02027', // no-break spaces keep the dates on one line
    short: '16 Jan – 27 Feb 2027',
    link: { href: 'https://www.upstreamgallery.nl/exhibitions/280/reboot-required', label: 'Exhibition page' },
  },
  {
    live: true,
    until: '2026-11-22',
    status: 'On view now',
    title: 'ESHRAQ at IDFA DocLab',
    text: 'De Brakke Grond, Amsterdam · 13–22 November · Free entry with reservation',
    short: '13–22 Nov · De Brakke Grond, Amsterdam',
    link: { href: '/2026-11-09-ESHRAQ-at-IDFA-DocLab/#visiting', label: 'Visiting details' },
  },
  {
    brand: 'steam',
    status: '5 January 2027',
    title: 'ESHRAQ on Steam, in Early Access',
    text: 'The Steam page is live. Add ESHRAQ to your wishlist to hear when it launches.',
    short: 'Wishlist it to hear at launch.',
    link: { href: 'https://store.steampowered.com/app/4869850/ESHRAQ/', label: 'Wishlist on Steam' },
  },
];
