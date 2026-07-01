import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { memoryStorage } from 'multer'
import { PreviewService } from './preview.service'
import { GeneratePreviewDto } from './dto/generate-preview.dto'

@Controller()
export class PreviewController {
  constructor(private readonly previewService: PreviewService) {}

  @Get('health')
  health() {
    return { status: 'ok' }
  }

  /** Returns the mock rug catalog so the frontend can render the picker. */
  @Get('rugs')
  rugs() {
    return { rugs: this.previewService.listRugs() }
  }

  /**
   * Composites the selected catalog rug into the uploaded room photo at its
   * true real-world scale. Expects multipart/form-data:
   *   - roomImage: File (JPG/PNG/WebP, <= 10MB)
   *   - rugId: string
   *   - roomSize: optional "small" | "medium" | "large" | "very-large"
   */
  @Post('generate-preview')
  @HttpCode(200)
  @UseInterceptors(
    FileInterceptor('roomImage', {
      storage: memoryStorage(),
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  async generatePreview(
    @UploadedFile() roomImage: Express.Multer.File,
    @Body() dto: GeneratePreviewDto,
  ) {
    return this.previewService.generatePreview(roomImage, dto)
  }
}
