# RNDown - Video Downloader

A high-performance web application to extract and download videos from RedNote (Xiaohongshu).

## 🚀 Features
- **Instant Extraction**: Paste a RedNote URL and get video details immediately.
- **Auto-Download**: Automatically triggers download if a direct `.mp4` file is available.
- **Smart Preview**: Shows a video preview even if direct download is restricted.
- **Premium Design**: Modern, dark-themed UI with glassmorphism effects.

## 🛠️ Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure API Token**:
   - Open the `.env` file.
   - Replace `YOUR_API_TOKEN_HERE` with your actual [Apify API Token](https://console.apify.com/account/integrations).

3. **Start the Server**:
   ```bash
   node server.js
   ```

4. **Access the App**:
   Open [http://localhost:3001](http://localhost:3001) in your browser.

## 🧩 Architecture
- **Backend**: Node.js + Express
- **Scraper**: Apify (EasyAPI RedNote Scraper)
- **Frontend**: Vanilla HTML/CSS/JS (Modern & Responsive)

## ⚠️ Limitations
- Only public RedNote posts can be extracted.
- Direct download is only available for `.mp4` formats. Streaming formats (like m3u8) will be shown in the preview player but cannot be downloaded directly via this tool.
