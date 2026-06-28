const puppeteer = require('puppeteer');
const fs = require('fs');

async function run() {
    const url = 'https://www.xiaohongshu.com/explore/6420e4e500000000070381bd';
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    try {
        const page = await browser.newPage();
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
        
        console.log('Navigating to:', url);
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
        
        console.log('Saving HTML...');
        const html = await page.content();
        fs.writeFileSync('puppeteer_page.html', html);
        console.log('Wrote page HTML to puppeteer_page.html');
        
        // Find if there is video tag
        const videos = await page.evaluate(() => {
            const elList = Array.from(document.querySelectorAll('video'));
            return elList.map(el => ({
                src: el.src,
                currentSrc: el.currentSrc
            }));
        });
        console.log('Videos found on page:', videos);
        
        // Find if there is any script containing __INITIAL_STATE__
        const scripts = await page.evaluate(() => {
            return Array.from(document.querySelectorAll('script'))
                .map(el => el.textContent)
                .filter(txt => txt.includes('__INITIAL_STATE__'))
                .map(txt => txt.substring(0, 500));
        });
        console.log('Scripts containing INITIAL_STATE:', scripts);
        
    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await browser.close();
        console.log('Browser closed.');
    }
}

run();
