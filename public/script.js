// ── Paste ──────────────────────────────────────────────────────────
async function pasteURL() {
  try {
    const text = await navigator.clipboard.readText();
    document.getElementById('urlInput').value = text;
  } catch {
    document.getElementById('urlInput').focus();
  }
}

// ── Validation ────────────────────────────────────────────────────
function isValidXHSUrl(url) {
  return /xiaohongshu\.com/i.test(url)
    || /xhslink\.com/i.test(url)
    || /xhs\.link/i.test(url);
}

// ── UI helpers ────────────────────────────────────────────────────
function setLoading(show) {
  document.getElementById('loadingMsg').classList.toggle('show', show);
  document.getElementById('dlBtn').disabled = show;
}

function showError(msg) {
  document.getElementById('errorText').textContent = msg;
  document.getElementById('errorMsg').classList.add('show');
  setTimeout(() => {
    if (document.getElementById('errorText').textContent === msg) {
      document.getElementById('errorMsg').classList.remove('show');
    }
  }, 12000);
}

function clearUI() {
  document.getElementById('errorMsg').classList.remove('show');
  const area = document.getElementById('resultArea');
  area.innerHTML = '';
  area.classList.remove('show');
}

// ── Main handler ──────────────────────────────────────────────────
async function handleDownload() {
  const url = document.getElementById('urlInput').value.trim();
  clearUI();

  if (!url) { showError('Please paste a RedNote link first.'); return; }
  if (!isValidXHSUrl(url)) { showError("That doesn't look like a valid RedNote link."); return; }

  setLoading(true);

  try {
    const res = await fetch('/api/extract', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });

    const data = await res.json();

    if (!res.ok) {
      showError(data.error || 'Something went wrong. Please try again.');
      return;
    }

    renderResults(data);

  } catch (err) {
    showError('Network error. Please check your connection.');
  } finally {
    setLoading(false);
  }
}

// ── Render results ────────────────────────────────────────────────
function renderResults(data) {
  const area = document.getElementById('resultArea');

  // Header card
  const header = document.createElement('div');
  header.className = 'result-header';

  const thumbHtml = data.thumbnail
    ? `<img class="result-thumb-img" src="${escHtml(data.thumbnail)}" alt="thumbnail" onerror="this.style.display='none'">`
    : `<div class="result-thumb-icon">🎬</div>`;

  const metaLine = `Video · ${escHtml(data.author || 'Unknown Author')} · No watermark`;

  header.innerHTML = `
    ${thumbHtml}
    <div class="result-info">
      <div class="result-title">${escHtml(data.title || 'RedNote Video')}</div>
      <div class="result-meta">${metaLine}</div>
    </div>`;
  area.appendChild(header);

  // Video item card
  if (!data.videoUrl) {
    const empty = document.createElement('div');
    empty.className = 'result-card';
    empty.innerHTML = `<div class="card-info"><div class="card-label">No downloadable video found</div><div class="card-meta">The link might have expired or requires a cookie.</div></div>`;
    area.appendChild(empty);
  } else {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <div class="media-icon">🎬</div>
      <div class="card-info">
        <div class="card-label">Original Video</div>
        <div class="card-meta">MP4 Video · Ready to download</div>
      </div>
      <a class="btn-dl" href="/api/download?url=${encodeURIComponent(data.videoUrl)}" target="_blank">
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
        Download
      </a>`;
    area.appendChild(card);
  }

  area.classList.add('show');
}

function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Enter key ─────────────────────────────────────────────────────
document.getElementById('urlInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleDownload();
});

// ── FAQ ───────────────────────────────────────────────────────────
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── Scroll reveal ─────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
