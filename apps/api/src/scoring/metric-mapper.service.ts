import { Injectable, Logger } from '@nestjs/common';
import { mapOnsiteMetrics } from './mappers/onsite-mapper';
// Import the onpage mapper once we refactor it

export interface MappedMetric {
    metricId: string;
    value: number; // 0-100 score
    data: any;     // specific payload for the metric
}

@Injectable()
export class MetricMapperService {
    private readonly logger = new Logger(MetricMapperService.name);

    /**
     * Takes a raw generic scan dump and expands it into granular mapped metrics.
     * 
     * @param module The module name (e.g. 'onsite', 'onpage')
     * @param category The generic category logged by the scanner (e.g. 'lcp', 'tech-stack')
     * @param rawData The raw JSON payload from the scanner
     * @returns An array of MappedMetric objects ready to be saved into the database
     */
    mapRawScanToMetrics(module: string, category: string, rawData: any): MappedMetric[] {
        try {
            if (module === 'onsite') {
                return mapOnsiteMetrics(category, rawData);
            }
            
            if (module === 'onpage') {
                // To be wired to the refactored metric-mappers.ts
                return [];
            }

            return [];
        } catch (error) {
            this.logger.error(`Failed to map raw scan to metrics for module ${module}, category ${category}: ${error.message}`);
            return [];
        }
    }
}
