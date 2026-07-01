import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { RoomSizeCategory, VALID_ROOM_SIZES } from '../../catalog/rug-catalog'

/**
 * Non-file fields for POST /generate-preview. The room photo itself arrives as
 * a multipart file (`roomImage`) and is handled by the FileInterceptor, not here.
 */
export class GeneratePreviewDto {
  @IsString()
  @IsNotEmpty()
  rugId: string

  @IsOptional()
  @IsIn(VALID_ROOM_SIZES)
  roomSize?: RoomSizeCategory
}
