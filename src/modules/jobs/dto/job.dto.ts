import { ApiProperty } from '@nestjs/swagger';

export class GeneratePdfDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  content: string;
}
