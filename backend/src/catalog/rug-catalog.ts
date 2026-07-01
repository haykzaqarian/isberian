/**
 * Mock rug catalog. In a real system this would be backed by a database or PIM.
 * Each rug carries the true real-world dimensions so the AI can place it
 * at an accurate scale, and an `image` URL the backend fetches itself (never
 * trusting a client-supplied rug image).
 *
 * NOTE: this catalog mirrors the frontend's `lib/rugs.ts`. Keep both in sync,
 * or have the frontend fetch `GET /rugs` from this service as the source of truth.
 */
export type RoomSizeCategory = 'small' | 'medium' | 'large' | 'very-large'

export interface CatalogRug {
  id: string
  name: string
  description: string
  /** Catalog product image URL. */
  image: string
  /** True real-world dimensions. */
  width: number
  length: number
  unit: 'ft'
  price: number
}

export const RUG_CATALOG: CatalogRug[] = [
  {
    id: 'persian-medallion',
    name: 'Persian Medallion',
    description: 'Classic hand-knotted medallion in deep crimson and ivory.',
    image: '/rugs/89660%20Iran.jpg',
    width: 8,
    length: 10,
    unit: 'ft',
    price: 1290,
  },
  {
    id: 'moroccan-trellis',
    name: 'Moroccan Trellis',
    description: 'Soft wool shag with a diamond trellis pattern.',
    image: '/rugs/89922%20Pakistan.jpg',
    width: 6,
    length: 9,
    unit: 'ft',
    price: 740,
  },
  {
    id: 'nordic-minimal',
    name: 'Nordic Minimal',
    description: 'Low-pile flatweave in muted oatmeal and charcoal stripes.',
    image: '/rugs/88399%20Turkey.jpg',
    width: 5,
    length: 8,
    unit: 'ft',
    price: 480,
  },
  {
    id: 'vintage-distressed',
    name: 'Vintage Distressed',
    description: 'Faded antique-look rug in terracotta and slate blue.',
    image: '/rugs/89974%20India.jpg',
    width: 9,
    length: 12,
    unit: 'ft',
    price: 1680,
  },
  {
    id: 'coastal-jute',
    name: 'Coastal Jute',
    description: 'Natural braided jute with a chunky woven texture.',
    image: '/rugs/89970%20India.jpg',
    width: 6,
    length: 9,
    unit: 'ft',
    price: 360,
  },
  {
    id: 'geometric-mod',
    name: 'Geometric Mod',
    description: 'Bold mid-century geometric blocks in clay and cream.',
    image: '/rugs/89675%20Iran.jpg',
    width: 8,
    length: 10,
    unit: 'ft',
    price: 950,
  },
  {
    id: 'hallway-runner',
    name: 'Hallway Runner',
    description: 'Narrow tribal runner ideal for hallways and entryways.',
    image: '/rugs/88419%20Armenia.jpg',
    width: 2.5,
    length: 8,
    unit: 'ft',
    price: 220,
  },
  {
    id: 'plush-abstract',
    name: 'Plush Abstract',
    description: 'High-pile abstract watercolor blend in warm neutrals.',
    image: '/rugs/87215%20Armenia.jpg',
    width: 9,
    length: 12,
    unit: 'ft',
    price: 1340,
  },
]

export const VALID_ROOM_SIZES: RoomSizeCategory[] = [
  'small',
  'medium',
  'large',
  'very-large',
]

export function findRugById(id: string): CatalogRug | undefined {
  return RUG_CATALOG.find((rug) => rug.id === id)
}
