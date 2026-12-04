import raw from './catalog.json'

export type Line = 'dermis' | 'cuteis'

export interface Product {
  id: string
  key: string
  name: string
  description: string
  image: string | null
  ratio: number
  contents: [string, string][]
  similar: string[]
}

export interface Range {
  /** URL-safe key, matches the legacy site's `?range=` values */
  slug: string
  line: Line
  label: string
  blurb: string
  products: Product[]
}

const products = raw.products as Product[]
export const productById = new Map(products.map((p) => [p.id, p]))

const meta: Record<Line, Record<string, { slug: string; label: string; blurb: string }>> = {
  dermis: {
    ANTIFUNGAL: { slug: 'antifungal', label: 'Anti-Fungal', blurb: 'Oral and topical antifungals for superficial and systemic fungal infections.' },
    ANTIBACTERIAL: { slug: 'antibacterial', label: 'Anti-Bacterial', blurb: 'Antibiotics and fusidic acid creams for bacterial skin infections.' },
    ANTIHISTAMINES: { slug: 'antihistamines', label: 'Anti-Histamines', blurb: 'Non-drowsy relief for allergic itch, urticaria and rhinitis.' },
    ANTIHELMINTICS: { slug: 'antihelmintics', label: 'Anti-Helmintics', blurb: 'Ivermectin strengths for scabies and parasitic infestations.' },
    ANTIDANDRUFF: { slug: 'antidandruff', label: 'Anti-Dandruff', blurb: 'Ketoconazole and ciclopirox care for a calm, flake-free scalp.' },
    HAIRCARE: { slug: 'haircare', label: 'Hair Care', blurb: 'The Hairfaire family, our flagship biotin and Baicapil hair range.' },
    MOISTURISING: { slug: 'moisturising', label: 'Moisturising', blurb: 'The Mydew barrier-repair range for dry, sensitive and atopic skin.' },
    MEDICATEDSOAP: { slug: 'medicatedsoap', label: 'Medicated Soap', blurb: 'Gentle medicated cleansers and body washes for daily therapy.' },
    PSORIASIS: { slug: 'psoriasis', label: 'Psoriasis', blurb: 'Topical steroid and keratolytic options for plaque control.' },
    SUNSCREEN: { slug: 'sunscreen', label: 'Sunscreen', blurb: 'Mysunguard broad-spectrum protection for Kerala sun and humidity.' },
    VITILIGO: { slug: 'vitiligo', label: 'Vitiligo', blurb: 'Tacrolimus strengths for vitiligo and inflammatory dermatoses.' },
    ESSENTIALVITAMINS: { slug: 'essentialvitamins', label: 'Essential Vitamins', blurb: 'Zinc, vitamin and D3 supplementation for skin and hair health.' },
  },
  cuteis: {
    MELASMA: { slug: 'melasma', label: 'Melasma', blurb: 'The GT-Mine glutathione range and serums for pigmentation and even tone.' },
    HAIRCAREC: { slug: 'haircarec', label: 'Hair Care', blurb: 'Hairfaire XL for men and women, with serums and repairing shampoo.' },
    FACEWASH: { slug: 'facewash', label: 'Facewash', blurb: 'Arbutin, glycolic and niacinamide cleansers for clear, bright skin.' },
    ANTIACNE: { slug: 'antiacne', label: 'Anti Acne', blurb: 'Clindamycin gels for inflammatory and comedonal acne.' },
    MOISTURISING: { slug: 'moisturising', label: 'Moisturising', blurb: 'Mydew Max serum for deep, weightless hydration.' },
  },
}

export const lines: Record<Line, { name: string; tagline: string; description: string }> = {
  dermis: {
    name: 'Dermis',
    tagline: 'Prescription dermatology',
    description: 'Therapeutic formulations that dermatologists across Kerala prescribe, covering infections and allergy as well as psoriasis and vitiligo.',
  },
  cuteis: {
    name: 'Cuteis',
    tagline: 'Cosmeceutical care',
    description: 'Clinically minded cosmeceuticals for pigmentation, acne, hair fall and everyday skin health.',
  },
}

export const ranges: Range[] = (Object.keys(meta) as Line[]).flatMap((line) =>
  Object.entries((raw.ranges as Record<Line, Record<string, string[]>>)[line]).map(([key, ids]) => ({
    ...meta[line][key],
    line,
    products: ids.map((id) => productById.get(id)!).filter(Boolean),
  })),
)

export const rangesFor = (line: Line) => ranges.filter((r) => r.line === line)
export const findRange = (line: Line, slug: string) => ranges.find((r) => r.line === line && r.slug === slug)
export const rangesOf = (p: Product) => ranges.filter((r) => r.products.some((x) => x.id === p.id))

/** All unique products, in catalogue order. */
export const allProducts: Product[] = Array.from(new Map(ranges.flatMap((r) => r.products).map((p) => [p.id, p])).values())

export const flagshipIds = [
  'hairfaire-xl-serum',
  'myketo-lotion',
  'mysunguard',
  'mydew-cream',
  'gt-mine-1000',
  'myvermecetin-12',
  'alergifre',
  'mycan-tab',
]
export const flagships = flagshipIds.map((id) => productById.get(id)).filter(Boolean) as Product[]
export const withImages = allProducts.filter((p) => p.image)
