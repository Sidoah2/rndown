# Project Overview: RNDown (RedNote Downloader)

RNDown is a premium, high-performance web application designed to extract and download videos from **RedNote (Xiaohongshu)**. It combines a robust backend scraping engine with a modern, glassmorphic frontend to provide a seamless user experience.

---

## 🚀 Key Features

### 1. **Instant Video Extraction**
- **Smart Link Detection**: Automatically parses RedNote URLs even if pasted within longer share text.
- **Deep Metadata Extraction**: Fetches titles, author names, and high-quality thumbnails using the Apify API.

### 2. **Advanced Download System**
- **Server-Side Proxy**: Bypasses cross-origin restrictions and platform blocks by proxying downloads through the Node.js backend.
- **Direct MP4 Support**: Triggers a browser download with proper filenames (`rednote_video.mp4`) for supported formats.
- **Auto-Player**: For streaming-only formats (m3u8), it provides an integrated player when direct download isn't feasible.

### 3. **Premium Design & UX**
- **Glassmorphism Aesthetic**: Modern dark theme with semi-transparent panels, subtle blurs, and vibrant gradients.
- **Micro-Animations**: Smooth hover effects, loading states, and transitions for a professional feel.
- **Fully Responsive**: Optimized for both desktop and mobile devices.

### 4. **Deployment & SEO**
- **Multi-Platform Ready**: Pre-configured for Vercel, Hostinger, and standard VPS deployments.
- **SEO Ready**: Includes `sitemap.xml` and semantic HTML5 for better search rankings.

---

## 🛠️ Technical Stack

| Component | Technology |
| :--- | :--- |
| **Backend** | Node.js, Express.js |
| **Data Fetching** | Axios |
| **Environment** | Dotenv |
| **Scraper** | Apify (zhorex/rednote-xiaohongshu-scraper) |
| **Frontend** | Vanilla HTML5, CSS3 (Custom Tokens), JavaScript (ES6) |
| **Web Server** | Apache/Nginx (via .htaccess) |

---

## 📂 Project Structure

- **`server.js`**: Core API logic for `/api/extract` and `/api/download`.
- **`public/`**:
  - **`index.html`**: Main UI structure.
  - **`style.css`**: Design system and animations.
  - **`script.js`**: Client-side logic and API integration.
- **`HOSTINGER_DEPLOYMENT_GUIDE.md`**: Comprehensive steps for deploying to shared hosting.
- **`.env.example`**: Template for required API tokens.

---

## ⚠️ Current Limitations
- Supports public RedNote posts only.
- Direct download is restricted to `.mp4` formats; streaming formats are playable but not directly downloadable via the tool.
