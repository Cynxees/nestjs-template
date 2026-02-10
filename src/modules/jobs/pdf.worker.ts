import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import PDFDocument from 'pdfkit';
import * as fs from 'fs';
import { Logger } from '@nestjs/common';
import { GeneratePdfDto } from './dto/job.dto';

@Processor('pdf-generation')
export class PdfWorker extends WorkerHost {
  private readonly logger = new Logger(PdfWorker.name);

  async process(
    job: Job<GeneratePdfDto, { path: string }, string>,
  ): Promise<{ path: string }> {
    this.logger.log(`Processing job ${job.id} for PDF generation...`);
    const { name, content } = job.data;

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const filePath = `./storage/pdf-${Date.now()}.pdf`;

      if (!fs.existsSync('./storage')) {
        fs.mkdirSync('./storage');
      }

      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);
      doc.fontSize(25).text(name, 100, 100);
      doc.fontSize(12).text(content, 100, 150);
      doc.end();

      stream.on('finish', () => {
        this.logger.log(`PDF generated at ${filePath}`);
        resolve({ path: filePath });
      });

      stream.on('error', (err: Error) => {
        this.logger.error(`Error generating PDF: ${err.message}`);
        reject(err);
      });
    });
  }
}
