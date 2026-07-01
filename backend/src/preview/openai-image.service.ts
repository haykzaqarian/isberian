import {
  Injectable,
  InternalServerErrorException,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common'
import OpenAI, { toFile } from 'openai'

/**
 * Thin wrapper around the OpenAI Images API. Keeps all SDK details in one place
 * so the rest of the app deals only with buffers and data URLs.
 */
@Injectable()
export class OpenAiImageService {
  private readonly logger = new Logger(OpenAiImageService.name)
  private readonly client: OpenAI | null
  private readonly model = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1'
  private readonly size = (process.env.OPENAI_IMAGE_SIZE ||
    '1024x1024') as '1024x1024' | '1536x1024' | '1024x1536' | 'auto'

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY
    this.client = apiKey ? new OpenAI({ apiKey }) : null
    if (!this.client) {
      this.logger.warn(
        'OPENAI_API_KEY is not set — /generate-preview will return 503 until it is configured.',
      )
    }
  }

  /**
   * Composites the rug product image into the room photo and returns the
   * result as a base64 PNG data URL. The room is passed first and the rug
   * second, matching the ordering the prompt refers to.
   */
  async compositeRug(
    roomBuffer: Buffer,
    rugBuffer: Buffer,
    prompt: string,
  ): Promise<string> {
    if (!this.client) {
      throw new ServiceUnavailableException(
        'Image generation is not configured. Set OPENAI_API_KEY on the server.',
      )
    }

    try {
      const result = await this.client.images.edit({
        model: this.model,
        image: [
          await toFile(roomBuffer, 'room.png', { type: 'image/png' }),
          await toFile(rugBuffer, 'rug.png', { type: 'image/png' }),
        ],
        prompt,
        size: this.size,
        n: 1,
      })

      const b64 = result.data?.[0]?.b64_json
      if (!b64) {
        throw new InternalServerErrorException(
          'The image model returned no image data.',
        )
      }

      return `data:image/png;base64,${b64}`
    } catch (err) {
      if (
        err instanceof ServiceUnavailableException ||
        err instanceof InternalServerErrorException
      ) {
        throw err
      }
      this.logger.error('OpenAI image edit failed', err as Error)
      const message =
        err instanceof Error ? err.message : 'Unknown image generation error'
      throw new InternalServerErrorException(
        `Failed to generate rug preview: ${message}`,
      )
    }
  }
}
