import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  PayloadTooLargeException,
  UnsupportedMediaTypeException,
} from '@nestjs/common'
import { findRugById, RUG_CATALOG, CatalogRug } from '../catalog/rug-catalog'
import { buildRugPlacementPrompt } from './prompt.builder'
import { GeneratePreviewDto } from './dto/generate-preview.dto'
import { OpenAiImageService } from './openai-image.service'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export interface PreviewResult {
  image: string
}

@Injectable()
export class PreviewService {
  constructor(private readonly openAiImage: OpenAiImageService) {}

  listRugs(): CatalogRug[] {
    return RUG_CATALOG
  }

  async generatePreview(
    roomImage: Express.Multer.File | undefined,
    dto: GeneratePreviewDto,
  ): Promise<PreviewResult> {
    // --- Validate the uploaded room image ---
    if (!roomImage) {
      throw new BadRequestException('A room image file is required.')
    }
    if (!ACCEPTED_TYPES.includes(roomImage.mimetype)) {
      throw new UnsupportedMediaTypeException(
        'Room image must be a JPG, PNG, or WebP file.',
      )
    }
    if (!roomImage.size || roomImage.size > MAX_FILE_SIZE) {
      throw new PayloadTooLargeException(
        'Room image is empty or exceeds the 10MB limit.',
      )
    }

    // --- Resolve the rug from the trusted catalog (never from the client) ---
    const rug = findRugById(dto.rugId)
    if (!rug) {
      throw new BadRequestException(`No rug found for id "${dto.rugId}".`)
    }

    // --- Fetch the rug product image by id from the catalog ---
    const rugBuffer = await this.fetchRugImage(rug)

    const prompt = buildRugPlacementPrompt(rug, dto.roomSize)
    const image = await this.openAiImage.compositeRug(
      roomImage.buffer,
      rugBuffer,
      prompt,
    )

    return { image }
  }

  private resolveRugImageUrl(image: string): string {
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image
    }
    const base =
      process.env.CATALOG_IMAGE_BASE_URL?.replace(/\/$/, '') ||
      'http://localhost:3000'
    return `${base}${image.startsWith('/') ? image : `/${image}`}`
  }

  private async fetchRugImage(rug: CatalogRug): Promise<Buffer> {
    try {
      const res = await fetch(this.resolveRugImageUrl(rug.image))
      if (!res.ok) {
        throw new Error(`status ${res.status}`)
      }
      return Buffer.from(await res.arrayBuffer())
    } catch {
      throw new BadGatewayException(
        'Could not load the rug image from the catalog.',
      )
    }
  }
}
