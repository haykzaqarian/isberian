import type { Rug, RoomSizeOption } from "@/lib/types"

/**
 * Mock rug catalog (MVP). Each rug carries true real-world dimensions so the
 * AI can respect scale. Product images live in `public/rugs/`.
 */
export const RUGS: Rug[] = [
  {
    id: "persian-medallion",
    name: "Persian Medallion",
    description: "Classic hand-knotted medallion in deep crimson and ivory.",
    image: "/rugs/89660%20Iran.jpg",
    width: 8,
    length: 10,
    unit: "ft",
    price: 1290,
  },
  {
    id: "moroccan-trellis",
    name: "Moroccan Trellis",
    description: "Soft wool shag with a diamond trellis pattern.",
    image: "/rugs/89922%20Pakistan.jpg",
    width: 6,
    length: 9,
    unit: "ft",
    price: 740,
  },
  {
    id: "nordic-minimal",
    name: "Nordic Minimal",
    description: "Low-pile flatweave in muted oatmeal and charcoal stripes.",
    image: "/rugs/88399%20Turkey.jpg",
    width: 5,
    length: 8,
    unit: "ft",
    price: 480,
  },
  {
    id: "vintage-distressed",
    name: "Vintage Distressed",
    description: "Faded antique-look rug in terracotta and slate blue.",
    image: "/rugs/89974%20India.jpg",
    width: 9,
    length: 12,
    unit: "ft",
    price: 1680,
  },
  {
    id: "coastal-jute",
    name: "Coastal Jute",
    description: "Natural braided jute with a chunky woven texture.",
    image: "/rugs/89970%20India.jpg",
    width: 6,
    length: 9,
    unit: "ft",
    price: 360,
  },
  {
    id: "geometric-mod",
    name: "Geometric Mod",
    description: "Bold mid-century geometric blocks in clay and cream.",
    image: "/rugs/89675%20Iran.jpg",
    width: 8,
    length: 10,
    unit: "ft",
    price: 950,
  },
  {
    id: "hallway-runner",
    name: "Hallway Runner",
    description: "Narrow tribal runner ideal for hallways and entryways.",
    image: "/rugs/88419%20Armenia.jpg",
    width: 2.5,
    length: 8,
    unit: "ft",
    price: 220,
  },
  {
    id: "plush-abstract",
    name: "Plush Abstract",
    description: "High-pile abstract watercolor blend in warm neutrals.",
    image: "/rugs/87215%20Armenia.jpg",
    width: 9,
    length: 12,
    unit: "ft",
    price: 1340,
  },
]

export const ROOM_SIZE_OPTIONS: RoomSizeOption[] = [
  { value: "small", label: "Small", hint: "~10–15 m²" },
  { value: "medium", label: "Medium", hint: "~15–25 m²" },
  { value: "large", label: "Large", hint: "~25–40 m²" },
  { value: "very-large", label: "Very Large", hint: "40 m²+" },
]

export function getRugById(id: string): Rug | undefined {
  return RUGS.find((rug) => rug.id === id)
}

export function formatRugSize(rug: Pick<Rug, "width" | "length" | "unit">): string {
  return `${rug.width} × ${rug.length} ${rug.unit}`
}
