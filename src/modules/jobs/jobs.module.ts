import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { PdfWorker } from './pdf.worker';
import { JobsController } from './jobs.controller';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'pdf-generation',
    }),
  ],
  providers: [PdfWorker],
  controllers: [JobsController],
})
export class JobsModule {}
