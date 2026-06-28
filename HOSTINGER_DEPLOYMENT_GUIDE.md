# 🚀 Hostinger Deployment Guide: rndown.com

Follow these exact steps to migrate and deploy your RedNote Downloader from Vercel to Hostinger.

---

## 1. Local Preparation

### A. Create `.htaccess`
Hostinger uses Apache as a reverse proxy for Node.js. Create a file named `.htaccess` in your root directory (the same folder as `server.js`) and paste the following:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  
  # Forward all requests to the Node.js application
  RewriteRule ^$ http://127.0.0.1:3000/ [P,L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
</IfModule>
```
*Note: Most Hostinger Node.js setups listen on port 3000 or 3001. If your app fails to connect, check the port assigned in your hPanel.*

### B. Package your Code
1.  Select all files **EXCEPT** `node_modules` and `.git`.
2.  Compress them into a file named `rndown-deploy.zip`.

---

## 2. Hostinger hPanel Configuration

### Step 1: Upload Files
1.  Log in to [Hostinger hPanel](https://hpanel.hostinger.com).
2.  Go to **Files -> File Manager**.
3.  Navigate to `domains/rndown.com/public_html`.
4.  Upload `rndown-deploy.zip` and **Extract** it there.

### Step 2: Setup Node.js
1.  Go to **Advanced -> Node.js** in hPanel.
2.  **Node.js Version:** Select **20.x** (latest stable).
3.  **Application Root:** `/public_html`
4.  **Application Entry File:** `server.js`
5.  **Environment Variables:** Click **Edit** and add:
    *   `APIFY_TOKEN` = `your_token_from_env`
    *   `NODE_ENV` = `production`
6.  Click **Save**.

### Step 3: Install Dependencies
1.  In the same Node.js dashboard, click the **NPM Install** button.
2.  Wait for the "Success" notification.

### Step 4: Start the App
1.  Click the **Start** or **Restart** button.
2.  Check the "Application Status" to ensure it says **Running**.

---

## 3. Domain & SSL Setup

### DNS Check
Ensure your domain **rndown.com** is pointing to Hostinger's nameservers:
*   `ns1.dns-parking.com`
*   `ns2.dns-parking.com`

### Enable SSL
1.  Go to **Security -> SSL**.
2.  Select **rndown.com** and click **Install SSL**.
3.  Ensure **HTTPS Enforced** is toggled ON.

---

## 4. Troubleshooting

| Issue | Solution |
| :--- | :--- |
| **503 Service Unavailable** | The Node.js app is stopped. Go to the Node.js dashboard and click "Start". |
| **404 on API calls** | Ensure `.htaccess` is in `public_html` and the port matches. |
| **Extraction Failed** | Check your `APIFY_TOKEN` in the Environment Variables section. |
| **White Screen** | Check `public/index.html` exists and that `app.use(express.static('public'))` is in `server.js`. |

---

## 5. Maintenance
To update the site in the future:
1.  Upload new files via File Manager.
2.  Go to the Node.js dashboard.
3.  Click **Restart App**.
