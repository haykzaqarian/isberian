export type DimensionUnit = "ft" | "cm"

export interface Rug {
  id: string
  name: string
  /** Public, fetchable image URL for the rug product photo. */
  image: string
  /** Short description of the rug's design/pattern. */
  description: string
  /** Real-world width of the rug. */
  width: number
  /** Real-world length of the rug. */
  length: number
  unit: DimensionUnit
  /** Display price (mock data, MVP only). */
  price: number
}

export type RoomSizeCategory = "small" | "medium" | "large" | "very-large"

export interface RoomSizeOption {
  value: RoomSizeCategory
  label: string
  hint: string
}

export interface GeneratePreviewResponse {
  /** Base64 data URL of the AI-generated room-with-rug preview. */
  image: string
}

export interface GeneratePreviewError {
  message: string
}
