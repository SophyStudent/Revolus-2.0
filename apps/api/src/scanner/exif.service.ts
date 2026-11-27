import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as exifParser from 'exif-parser';

@Injectable()
export class ExifService {
    private readonly logger = new Logger(ExifService.name);

    async extractExif(url: string) {
        try {
            this.logger.log(`Downloading image for EXIF extraction: ${url}`);
            
            // Validate URL
            if (!url.startsWith('http')) {
                throw new Error('Invalid URL protocol. Must be http or https.');
            }

            // Download the image as a buffer (limit to 10MB timeout)
            const response = await axios.get(url, { 
                responseType: 'arraybuffer', 
                timeout: 8000,
                maxContentLength: 10 * 1024 * 1024 // 10MB max
            });
            
            const buffer = Buffer.from(response.data);
            
            // Verify it's a JPEG (exif-parser only works on JPEGs)
            // JPEG magic numbers are 0xFF 0xD8
            if (buffer.length < 2 || buffer[0] !== 0xFF || buffer[1] !== 0xD8) {
                return {
                    status: 'success',
                    hasGeotags: false,
                    message: 'Not a standard JPEG. Modern formats (WebP/AVIF/PNG) or heavily optimized JPEGs typically do not contain EXIF GPS data.'
                };
            }

            // Parse EXIF
            const parser = exifParser.create(buffer);
            const result = parser.parse();
            
            if (result.tags && result.tags.GPSLatitude && result.tags.GPSLongitude) {
                return {
                    status: 'success',
                    hasGeotags: true,
                    gps: {
                        latitude: result.tags.GPSLatitude,
                        longitude: result.tags.GPSLongitude
                    },
                    metadata: {
                        make: result.tags.Make,
                        model: result.tags.Model,
                        software: result.tags.Software,
                        dateTime: result.tags.DateTimeOriginal
                    }
                };
            }
            
            return {
                status: 'success',
                hasGeotags: false,
                message: 'EXIF data found, but no GPS coordinates are present.'
            };
        } catch (error: any) {
            this.logger.error(`Failed to extract EXIF from ${url}: ${error.message}`);
            return {
                status: 'error',
                hasGeotags: false,
                message: `Could not parse EXIF: ${error.message}`
            };
        }
    }
}
