import { Module } from '@nestjs/common'
import { PreviewController } from './preview.controller'
import { PreviewService } from './preview.service'
import { OpenAiImageService } from './openai-image.service'

@Module({
  controllers: [PreviewController],
  providers: [PreviewService, OpenAiImageService],
})
export class PreviewModule {}
