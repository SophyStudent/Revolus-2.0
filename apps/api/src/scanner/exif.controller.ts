import { Controller, Post, Body } from '@nestjs/common';
import { ExifService } from './exif.service';

@Controller('scanner')
export class ExifController {
    constructor(private readonly exifService: ExifService) {}

    @Post('extract-exif')
    async extractExif(@Body('url') url: string) {
        if (!url) {
            return { status: 'error', message: 'Image URL is required in the request body.' };
        }
        return await this.exifService.extractExif(url);
    }
}
