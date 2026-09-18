import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const videosDir = path.join(rootDir, 'client', 'static', 'media', 'videos');
const thumbsDir = path.join(rootDir, 'client', 'static', 'media', 'thumbnails');

if (!fs.existsSync(thumbsDir)) {
  fs.mkdirSync(thumbsDir, { recursive: true });
}

const videoFiles = fs.readdirSync(videosDir).filter((f) => f.endsWith('.mp4'));
console.log(`Found ${videoFiles.length} video files to generate thumbnails for.`);

const PORT = 9876;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html>
<html>
<body>
  <h2>Generating thumbnails...</h2>
  <div id="status">Starting...</div>
  <canvas id="c" style="display:none"></canvas>
  <script>
    const videos = ${JSON.stringify(videoFiles)};
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const status = document.getElementById('status');

    async function processVideo(videoName) {
      return new Promise((resolve) => {
        status.innerText = 'Processing: ' + videoName;
        const v = document.createElement('video');
        v.preload = 'auto';
        v.muted = true;
        v.playsInline = true;
        v.src = '/video/' + encodeURIComponent(videoName);

        let resolved = false;
        const timeout = setTimeout(() => {
          if (!resolved) {
            console.warn('Timeout for ' + videoName);
            resolved = true;
            resolve();
          }
        }, 6000);

        v.onloadedmetadata = () => {
          // seek to 1.5s or 10% of duration to get good frame
          const targetTime = Math.min(1.5, (v.duration || 2) * 0.2);
          v.currentTime = targetTime;
        };

        v.onseeked = async () => {
          if (resolved) return;
          resolved = true;
          clearTimeout(timeout);

          try {
            const w = v.videoWidth || 640;
            const h = v.videoHeight || 360;
            // scale to max width 640 for compact crisp thumbnail
            const scale = Math.min(1, 640 / w);
            canvas.width = Math.round(w * scale);
            canvas.height = Math.round(h * scale);
            ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

            await fetch('/save', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: videoName, data: dataUrl })
            });
          } catch (e) {
            console.error('Error capture ' + videoName, e);
          }
          resolve();
        };

        v.onerror = (e) => {
          console.error('Video load error ' + videoName, e);
          if (!resolved) {
            resolved = true;
            clearTimeout(timeout);
            resolve();
          }
        };
      });
    }

    async function run() {
      for (const v of videos) {
        await processVideo(v);
      }
      status.innerText = 'Complete!';
      await fetch('/done', { method: 'POST' });
    }

    run();
  </script>
</body>
</html>`);
  } else if (req.url.startsWith('/video/')) {
    const filename = decodeURIComponent(req.url.replace('/video/', ''));
    const filePath = path.join(videosDir, filename);
    if (fs.existsSync(filePath)) {
      const stat = fs.statSync(filePath);
      const range = req.headers.range;
      if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + 1024 * 1024 * 2, stat.size - 1);
        const chunksize = (end - start) + 1;
        const file = fs.createReadStream(filePath, { start, end });
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunksize,
          'Content-Type': 'video/mp4',
        });
        file.pipe(res);
      } else {
        res.writeHead(200, {
          'Content-Length': stat.size,
          'Content-Type': 'video/mp4',
          'Accept-Ranges': 'bytes'
        });
        fs.createReadStream(filePath).pipe(res);
      }
    } else {
      res.writeHead(404);
      res.end();
    }
  } else if (req.url === '/save' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { name, data } = JSON.parse(body);
        const base64Data = data.replace(/^data:image\/jpeg;base64,/, '');
        const targetFile = path.join(thumbsDir, name.replace('.mp4', '.jpg'));
        fs.writeFileSync(targetFile, base64Data, 'base64');
        console.log(`✓ Saved thumbnail: ${path.basename(targetFile)}`);
      } catch (err) {
        console.error('Failed to save thumbnail:', err);
      }
      res.writeHead(200);
      res.end('ok');
    });
  } else if (req.url === '/done' && req.method === 'POST') {
    res.writeHead(200);
    res.end('ok');
    console.log('🎉 All thumbnails generated successfully!');
    setTimeout(() => {
      server.close();
      process.exit(0);
    }, 1000);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}...`);
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edgeProcess = spawn(edgePath, [
    '--headless=new',
    '--disable-gpu',
    `http://localhost:${PORT}`
  ]);

  edgeProcess.on('error', (err) => {
    console.error('Failed to start Edge:', err);
  });
});
