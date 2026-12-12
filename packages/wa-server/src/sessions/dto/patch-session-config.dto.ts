import { IsOptional, IsInt, Min, Max, IsBoolean, IsArray, IsIn, ArrayUnique } from 'class-validator';
import { IGNORABLE_CHAT_TYPES, IGNORABLE_MESSAGE_TYPES } from '../../whatsapp/incoming-filter';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PatchSessionConfigDto {
  @ApiPropertyOptional({
    description: 'Minimum anti-ban delay in milliseconds added before each outgoing message (0 = disabled).',
    example: 1000,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(300000)
  random_delay_min_ms?: number;

  @ApiPropertyOptional({
    description: 'Maximum anti-ban delay in milliseconds. A random value between min and max is chosen per message. Set both to 0 to disable.',
    example: 3000,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(300000)
  random_delay_max_ms?: number;

  @ApiPropertyOptional({
    description: 'When true, incoming messages are automatically marked as read. Useful for bot sessions.',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  auto_read_on_receive?: boolean;

  @ApiPropertyOptional({
    description: 'When false, incoming message events are suppressed and not forwarded to your webhook.',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  receive_enabled?: boolean;

  @ApiPropertyOptional({
    description: 'Incoming chat types that are not forwarded to your webhook.',
    enum: IGNORABLE_CHAT_TYPES,
    isArray: true,
    example: ['group', 'status'],
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsIn(IGNORABLE_CHAT_TYPES, { each: true })
  ignore_chat_types?: string[];

  @ApiPropertyOptional({
    description: 'Incoming message types that are not forwarded to your webhook.',
    enum: IGNORABLE_MESSAGE_TYPES,
    isArray: true,
    example: ['sticker', 'reaction'],
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsIn(IGNORABLE_MESSAGE_TYPES, { each: true })
  ignore_message_types?: string[];

  @ApiPropertyOptional({
    description: 'Maximum outgoing messages per rolling 60 seconds (0 = unlimited). The server paces sends so this rate is never exceeded.',
    example: 20,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1000)
  max_messages_per_minute?: number;
}
