import WORDMARK from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-wordmark.svg?raw'
import LOGOMARK from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?raw'

export const SITE = {
  name: 'Kolkrabbi',
  wordmark: WORDMARK,
  logomark: LOGOMARK,
  navItems: [['Our Fonts', '/#typefaces'], ['Trial', '/trial'], ['About', '/about'], ['Fonts in Use', '/fonts-in-use'], ['Licensing', '/licensing'], ['Contact', '/contact']].map(([label, to]) => ({ label, to })),
  takeover: { social: { href: 'https://www.instagram.com/kolkrabbi_/', label: 'Instagram', icon: 'social-instagram' } },
}
