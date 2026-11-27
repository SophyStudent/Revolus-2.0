import { Injectable, Logger } from '@nestjs/common';
import { chromium, Browser, Page } from 'playwright';

@Injectable()
export class PlaywrightService {
    private readonly logger = new Logger(PlaywrightService.name);
    private browser: Browser | null = null;

    async getBrowser(): Promise<Browser> {
        if (!this.browser) {
            this.browser = await chromium.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });
        }
        return this.browser;
    }

    async getRenderedContent(url: string): Promise<{ html: string; text: string }> {
        this.logger.log(`Rendering page with Playwright: ${url}`);
        const browser = await this.getBrowser();
        const page: Page = await browser.newPage();

        try {
            await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

            // Wait a bit for any dynamic content to load
            await page.waitForTimeout(2000);

            const html = await page.content();
            const text = await page.evaluate(() => document.body.innerText);

            return { html, text };
        } catch (error: any) {
            this.logger.error(`Error rendering page: ${error.message}`);
            throw error;
        } finally {
            await page.close();
        }
    }

    async closeBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }

    async onModuleDestroy() {
        await this.closeBrowser();
    }
}
