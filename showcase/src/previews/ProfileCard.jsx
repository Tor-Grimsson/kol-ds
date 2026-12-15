import { ProfileCard } from '@kolkrabbi/kol-component'
import LOCKUP from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-lockup-v.svg?raw'

export const stage = 'lg'

const CARD = {
  image: 'https://b2.kolkrabbi.io/website/asset-library/studio/card-about/studio-about-1200.jpg',
  alt: 'Tór Grímsson — Kolkrabbi',
  logo: <span role="img" aria-label="Kolkrabbi" dangerouslySetInnerHTML={{ __html: LOCKUP }} />,
  name: 'Tór Grímsson',
  email: 'hello@kolkrabbi.io',
  socials: [
    { icon: 'social-instagram-2', href: 'https://www.instagram.com/kolkrabbi_/', label: 'Instagram' },
    { icon: 'social-dribbble', href: 'https://dribbble.com/kolkrabbi', label: 'Dribbble' },
    { icon: 'social-behance', href: 'https://www.behance.net/kolkrabbi_', label: 'Behance' },
    { icon: 'social-youtube', href: 'https://www.youtube.com/@kolkrabbi', label: 'YouTube' },
    { icon: 'social-tiktok', href: 'https://www.tiktok.com/@kolkrabbi', label: 'TikTok' },
  ],
}

export const sizes = ['lg', 'xl', 'md', 'sm']

export default function ProfileCardPreview({ size = 'lg' }) {
  return (
    <div className="flex flex-col items-start gap-8">
      <ProfileCard {...CARD} size={size} className="w-full" defaultOpen />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-col items-start gap-8">
      <div className="flex flex-wrap items-start gap-8">
        <div className="w-[320px]">
          <ProfileCard {...CARD} size="lg" orientation="horizontal" shelfTheme="light" controlVariant="primary" pad="lg" defaultOpen />
        </div>
        <ProfileCard {...CARD} size="sm" shelfTheme="light" shelfBackground="secondary" defaultOpen />
      </div>
    </div>
  )
}
