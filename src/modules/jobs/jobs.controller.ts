import { Controller, Post, Body } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GeneratePdfDto } from './dto/job.dto';

@ApiTags('jobs')
@Controller('jobs')
export class JobsController {
  constructor(
    @InjectQueue('pdf-generation') private readonly pdfQueue: Queue,
  ) {}

  @Post('pdf')
  @ApiOperation({ summary: 'Trigger background PDF generation' })
  async generatePdf(
    @Body() data: GeneratePdfDto,
  ): Promise<{ jobId: string | undefined }> {
    const job = await this.pdfQueue.add('generate', data);
    return { jobId: job.id };
  }
}
