import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

export interface CitationSource {
    source: string;
    url: string;
    name: string;
    address: string;
    phone: string;
    website: string;
    isConsistent: boolean;
}

export interface NAPData {
    name: string;
    address: string;
    phone: string;
    website?: string;
}

@Injectable()
export class CitationScraperService {
    private readonly logger = new Logger(CitationScraperService.name);
    private readonly jinaBaseUrl = 'https://r.jina.ai';

    /**
     * Scrape citation from a directory URL using Jina AI
     */
    async scrapeCitation(url: string): Promise<NAPData | null> {
        try {
            const jinaUrl = `${this.jinaBaseUrl}/${url}`;
            const response = await axios.get(jinaUrl, {
                headers: {
                    'Accept': 'text/plain',
                    'X-Return-Format': 'markdown'
                },
                timeout: 15000
            });

            const content = response.data;
            return this.extractNAPFromContent(content);
        } catch (error: any) {
            this.logger.error(`Jina AI scraping failed for ${url}: ${error.message}`);
            return null;
        }
    }

    /**
     * Extract NAP (Name, Address, Phone) from scraped content
     */
    private extractNAPFromContent(content: string): NAPData | null {
        try {
            // Extract business name (usually in h1 or first prominent line)
            const nameMatch = content.match(/^#\s+(.+)$/m) || content.match(/\*\*([^*]+)\*\*/);
            const name = nameMatch ? nameMatch[1].trim() : '';

            // Extract phone number (various formats)
            const phonePatterns = [
                /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/,  // (555) 123-4567 or 555-123-4567
                /\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/, // +1 555-123-4567
                /tel:[\s]*([0-9\-\(\)\s]+)/i, // tel: link
                /phone:[\s]*([0-9\-\(\)\s]+)/i // "Phone: xxx"
            ];
            let phone = '';
            for (const pattern of phonePatterns) {
                const match = content.match(pattern);
                if (match) {
                    phone = match[0].replace(/tel:/i, '').replace(/phone:/i, '').trim();
                    break;
                }
            }

            // Extract address (look for street number + street name)
            const addressPatterns = [
                /\d+\s+[A-Z][a-z]+\s+(Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr|Court|Ct|Way)[,\s]+[A-Z][a-z]+[,\s]+[A-Z]{2}\s+\d{5}/i,
                /\d+\s+[^,\n]+[,\s]+[A-Z][a-z]+[,\s]+[A-Z]{2}\s+\d{5}/i,
                /address:[\s]*([^\n]+)/i
            ];
            let address = '';
            for (const pattern of addressPatterns) {
                const match = content.match(pattern);
                if (match) {
                    address = match[0].replace(/address:/i, '').trim();
                    break;
                }
            }

            // Extract website
            const websiteMatch = content.match(/https?:\/\/[^\s\)]+/);
            const website = websiteMatch ? websiteMatch[0] : '';

            if (!name && !phone && !address) {
                return null;
            }

            return {
                name,
                address,
                phone,
                website
            };
        } catch (error: any) {
            this.logger.error(`NAP extraction failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape Yelp listing for NAP data
     */
    async scrapeYelp(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            // Search for business on Yelp
            const searchQuery = `${businessName} ${location}`.replace(/\s+/g, '-').toLowerCase();
            const yelpUrl = `https://www.yelp.com/search?find_desc=${encodeURIComponent(businessName)}&find_loc=${encodeURIComponent(location)}`;

            const nap = await this.scrapeCitation(yelpUrl);
            if (!nap) return null;

            return {
                source: 'Yelp',
                url: yelpUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true // Will be calculated later
            };
        } catch (error: any) {
            this.logger.error(`Yelp scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape Yellow Pages for NAP data
     */
    async scrapeYellowPages(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            const yellowPagesUrl = `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(businessName)}&geo_location_terms=${encodeURIComponent(location)}`;

            const nap = await this.scrapeCitation(yellowPagesUrl);
            if (!nap) return null;

            return {
                source: 'Yellow Pages',
                url: yellowPagesUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true
            };
        } catch (error: any) {
            this.logger.error(`Yellow Pages scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape Better Business Bureau for NAP data
     */
    async scrapeBBB(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            const bbbUrl = `https://www.bbb.org/search?find_text=${encodeURIComponent(businessName)}&find_loc=${encodeURIComponent(location)}`;

            const nap = await this.scrapeCitation(bbbUrl);
            if (!nap) return null;

            return {
                source: 'Better Business Bureau',
                url: bbbUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true
            };
        } catch (error: any) {
            this.logger.error(`BBB scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape Bing Places for NAP data
     */
    async scrapeBingPlaces(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            const bingUrl = `https://www.bing.com/maps?q=${encodeURIComponent(businessName + ' ' + location)}`;

            const nap = await this.scrapeCitation(bingUrl);
            if (!nap) return null;

            return {
                source: 'Bing Places',
                url: bingUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true
            };
        } catch (error: any) {
            this.logger.error(`Bing Places scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape Apple Maps for NAP data
     */
    async scrapeAppleMaps(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(businessName + ' ' + location)}`;

            const nap = await this.scrapeCitation(appleMapsUrl);
            if (!nap) return null;

            return {
                source: 'Apple Maps',
                url: appleMapsUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true
            };
        } catch (error: any) {
            this.logger.error(`Apple Maps scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape MapQuest for NAP data
     */
    async scrapeMapQuest(businessName: string, location: string): Promise<CitationSource | null> {
        try {
            const mapquestUrl = `https://www.mapquest.com/search/results?query=${encodeURIComponent(businessName + ' ' + location)}`;

            const nap = await this.scrapeCitation(mapquestUrl);
            if (!nap) return null;

            return {
                source: 'MapQuest',
                url: mapquestUrl,
                name: nap.name,
                address: nap.address,
                phone: nap.phone,
                website: nap.website || '',
                isConsistent: true
            };
        } catch (error: any) {
            this.logger.error(`MapQuest scraping failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Scrape all major citation sources
     */
    async scrapeAllCitations(businessName: string, location: string): Promise<CitationSource[]> {
        this.logger.log(`Scraping citations for: ${businessName} in ${location}`);

        const citations = await Promise.all([
            this.scrapeYelp(businessName, location),
            this.scrapeYellowPages(businessName, location),
            this.scrapeBBB(businessName, location),
            this.scrapeBingPlaces(businessName, location),
            this.scrapeAppleMaps(businessName, location),
            this.scrapeMapQuest(businessName, location)
        ]);

        return citations.filter((citation): citation is CitationSource => citation !== null);
    }

    /**
     * Calculate NAP consistency score
     */
    calculateNAPConsistency(citations: CitationSource[], referenceNAP: NAPData): {
        consistencyScore: number;
        nameConsistency: boolean;
        addressConsistency: boolean;
        phoneConsistency: boolean;
        inconsistencies: string[];
    } {
        if (citations.length === 0) {
            return {
                consistencyScore: 0,
                nameConsistency: false,
                addressConsistency: false,
                phoneConsistency: false,
                inconsistencies: ['No citations found']
            };
        }

        const inconsistencies: string[] = [];
        let nameMatches = 0;
        let addressMatches = 0;
        let phoneMatches = 0;

        citations.forEach(citation => {
            // Normalize and compare names
            const normalizedRefName = this.normalizeName(referenceNAP.name);
            const normalizedCitName = this.normalizeName(citation.name);
            if (normalizedRefName === normalizedCitName) {
                nameMatches++;
            } else {
                inconsistencies.push(`${citation.source}: Name mismatch - "${citation.name}"`);
            }

            // Normalize and compare addresses
            const normalizedRefAddress = this.normalizeAddress(referenceNAP.address);
            const normalizedCitAddress = this.normalizeAddress(citation.address);
            if (normalizedRefAddress === normalizedCitAddress) {
                addressMatches++;
            } else {
                inconsistencies.push(`${citation.source}: Address mismatch - "${citation.address}"`);
            }

            // Normalize and compare phones
            const normalizedRefPhone = this.normalizePhone(referenceNAP.phone);
            const normalizedCitPhone = this.normalizePhone(citation.phone);
            if (normalizedRefPhone === normalizedCitPhone) {
                phoneMatches++;
            } else {
                inconsistencies.push(`${citation.source}: Phone mismatch - "${citation.phone}"`);
            }
        });

        const totalCitations = citations.length;
        const nameConsistency = nameMatches === totalCitations;
        const addressConsistency = addressMatches === totalCitations;
        const phoneConsistency = phoneMatches === totalCitations;

        const consistencyScore = Math.round(
            ((nameMatches + addressMatches + phoneMatches) / (totalCitations * 3)) * 100
        );

        return {
            consistencyScore,
            nameConsistency,
            addressConsistency,
            phoneConsistency,
            inconsistencies
        };
    }

    /**
     * Normalize business name (remove Inc., LLC, punctuation)
     */
    private normalizeName(name: string): string {
        return name
            .toLowerCase()
            .replace(/\b(inc|llc|ltd|corp|corporation|company|co)\b\.?/gi, '')
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    /**
     * Normalize address (street/st, avenue/ave, etc.)
     */
    private normalizeAddress(address: string): string {
        return address
            .toLowerCase()
            .replace(/\bstreet\b/g, 'st')
            .replace(/\bavenue\b/g, 'ave')
            .replace(/\broad\b/g, 'rd')
            .replace(/\bboulevard\b/g, 'blvd')
            .replace(/\blane\b/g, 'ln')
            .replace(/\bdrive\b/g, 'dr')
            .replace(/\bcourt\b/g, 'ct')
            .replace(/\bsuite\b/g, 'ste')
            .replace(/\bapartment\b/g, 'apt')
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    /**
     * Normalize phone number (digits only)
     */
    private normalizePhone(phone: string): string {
        return phone.replace(/\D/g, '');
    }
}
