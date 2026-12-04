export type GalleryCategory = 'international-trips' | 'conferences' | 'misc'

export interface GalleryItem {
  src: string
  alt: string
  category: GalleryCategory
  w: number
  h: number
}

export const galleryCategories: { key: 'all' | GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'international-trips', label: 'International Trips' },
  { key: 'conferences', label: 'Conferences' },
  { key: 'misc', label: 'Misc' },
]

/**
 * The live site loads its gallery from Firebase storage, which this redesign does not
 * connect to. To add photos, drop them in /public/img/gallery and list them here.
 */
export const gallery: GalleryItem[] = [
  { src: '/img/site/care.webp', alt: 'Moisturiser being applied to skin', category: 'misc', w: 538, h: 668 },
  { src: '/img/site/sreekumar.webp', alt: 'Sreekumar P K, Founder & CEO', category: 'misc', w: 800, h: 800 },
  { src: '/img/site/career.webp', alt: 'Join the Mypharma team', category: 'misc', w: 728, h: 494 },
  { src: '/img/site/sreekanth.webp', alt: 'Sreekanth Omanakuttan, General Manager', category: 'misc', w: 682, h: 1024 },
  { src: '/img/products/hairfaire-xl-serum.webp', alt: 'Hairfaire XL Serum', category: 'misc', w: 288, h: 900 },
  { src: '/img/site/athulya.webp', alt: 'Athulya, Manager HR', category: 'misc', w: 923, h: 1280 },
  { src: '/img/products/mysunguard.webp', alt: 'Mysunguard sunscreen', category: 'misc', w: 398, h: 900 },
]
