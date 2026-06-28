const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT;
const APIFY_TOKEN = process.env.APIFY_TOKEN;

// POST /extract - Call Apify to get video details
app.post('/api/extract', async (req, res) => {
    let { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    // Extract URL in case user pasted the whole share text (e.g. "Title http://xhslink.com/...")
    const urlMatch = url.match(/https?:\/\/[^\s]+/);
    if (urlMatch) {
        url = urlMatch[0];
    }

    try {
        const apifyUrl = `https://api.apify.com/v2/acts/zhorex~rednote-xiaohongshu-scraper/run-sync-get-dataset-items?token=${APIFY_TOKEN}`;

        const payload = {
            mode: 'video',
            postUrls: [url],
            maxResults: 1
        };

        console.log('Sending payload to zhorex Apify:', JSON.stringify(payload, null, 2));

        const response = await axios.post(apifyUrl, payload, {
            headers: { 'Content-Type': 'application/json' }
        });

        const data = response.data;
        // Log the ENTIRE object to see all available fields for debugging
        console.log('--- FULL APIFY ITEM START ---');
        console.log(JSON.stringify(data[0], null, 2));
        console.log('--- FULL APIFY ITEM END ---');

        if (!data || data.length === 0) {
            return res.status(404).json({ error: 'No data found for this URL' });
        }

        const item = data[0];

        // Handle zhorex output mapping
        const videoUrl = item.videoUrl || item.downloadUrl || (item.video && item.video.url) || item.video_url || null;
        const thumbnail = item.coverUrl || item.firstFrameUrl || item.cover || (item.images && item.images[0]) || null;
        const title = item.title || item.description || item.desc || 'RedNote Video';
        const author = (item.author && (item.author.nickname || item.author.name)) || item.nickname || 'Unknown Author';

        const result = {
            videoUrl,
            title,
            author,
            thumbnail,
            isDownloadable: videoUrl && (videoUrl.includes('.mp4') || !videoUrl.includes('.m3u8'))
        };

        if (!result.videoUrl) {
            return res.status(404).json({ error: 'No video found in this post' });
        }

        res.json(result);
    } catch (error) {
        if (error.response) {
            console.error('Apify API Error:', error.response.status, error.response.data);
            let userFriendlyError = 'Apify API Error';
            const apifyErrorData = error.response.data && error.response.data.error;

            if (apifyErrorData && apifyErrorData.message && apifyErrorData.message.includes('usage hard limit exceeded')) {
                userFriendlyError = 'Apify API quota limit exceeded. Please update the APIFY_TOKEN in your .env file.';
            } else if (apifyErrorData && apifyErrorData.message) {
                userFriendlyError = `Apify API Error: ${apifyErrorData.message}`;
            }

            res.status(error.response.status).json({
                error: userFriendlyError,
                details: error.response.data
            });
        } else {
            console.error('Extraction error:', error.message);
            res.status(500).json({ error: 'Failed to extract video details' });
        }
    }
});

// GET /download - Proxy the video download
app.get('/api/download', async (req, res) => {
    const videoUrl = req.query.url;

    if (!videoUrl) {
        return res.status(400).send('Video URL is required');
    }

    console.log('Attempting to download video from:', videoUrl);

    try {
        const response = await axios({
            method: 'get',
            url: videoUrl,
            responseType: 'stream',
            maxRedirects: 5,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Referer': 'https://www.xiaohongshu.com/'
            }
        });

        const contentType = response.headers['content-type'] || 'video/mp4';
        console.log('Source Content-Type:', contentType);

        // If it's not a video (e.g. an error page or XML), log it
        if (!contentType.includes('video') && !contentType.includes('octet-stream')) {
            console.warn('Warning: Source response is not a video format. It might be an error page.');
        }

        res.setHeader('Content-Disposition', 'attachment; filename="rednote_video.mp4"');
        res.setHeader('Content-Type', contentType);

        response.data.pipe(res);

        response.data.on('end', () => {
            console.log('Download stream completed successfully');
        });

    } catch (error) {
        console.error('Download error:', error.message);
        if (error.response) {
            console.error('Download Error Data:', error.response.status);
        }
        res.status(500).send('Failed to download video');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
