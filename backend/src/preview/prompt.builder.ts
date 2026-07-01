import { CatalogRug, RoomSizeCategory } from '../catalog/rug-catalog'

const ROOM_SIZE_HINTS: Record<RoomSizeCategory, string> = {
  small: 'The room is small (roughly 10–15 m²).',
  medium: 'The room is medium-sized (roughly 15–25 m²).',
  large: 'The room is large (roughly 25–40 m²).',
  'very-large': 'The room is very large (40 m² or more).',
}

/**
 * Builds the strict, scale-accurate instruction sent to the OpenAI Images API.
 * The FIRST input image is the user's room; the SECOND is the rug product photo.
 */
export function buildRugPlacementPrompt(
  rug: CatalogRug,
  roomSize?: RoomSizeCategory,
): string {
  const dimensions = `${rug.width} ${rug.unit} wide by ${rug.length} ${rug.unit} long`
  const roomHint = roomSize ? ` ${ROOM_SIZE_HINTS[roomSize]}` : ''

  return [
    'You are compositing a real product into a real photo for an e-commerce rug visualizer.',
    "The FIRST image is a photograph of the customer's room. The SECOND image is the rug product photo.",
    `Place the rug from the second image flat on the floor of the room in the first image.${roomHint}`,
    '',
    'STRICT REQUIREMENTS (prioritize realistic scale accuracy over artistic freedom):',
    `- The rug measures exactly ${dimensions} in the real world. Scale it to match these true dimensions relative to the room's floor area and any visible furniture (sofas, tables, beds, doorways).`,
    "- Do NOT distort, stretch, crop, or change the rug's aspect ratio. Preserve its real-world proportions exactly.",
    "- Preserve the rug's design, colors, and pattern exactly as shown in the product photo.",
    "- Lay the rug naturally and flat on the floor surface, following the room's existing perspective and vanishing points.",
    "- Match the room's lighting: add realistic, soft contact shadows and consistent light direction so the rug looks physically present.",
    '- Keep all existing room elements (walls, furniture, windows, flooring) unchanged. Only add the rug.',
    '- The rug must sit under furniture where appropriate, not float above the floor.',
    '',
    'Return a single photorealistic image of the same room with the correctly scaled rug placed on the floor.',
  ].join('\n')
}
