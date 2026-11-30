/**
 * Comprehensive Automated Testing Suite
 * Portofolio Website Nabilah Sahda Firjatullah
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const TEST_PORT = 5178;

// Jalankan temporary server khusus testing
const serverProc = spawn('node', ['server.js'], {
  cwd: __dirname,
  env: { ...process.env, PORT: String(TEST_PORT) },
  stdio: 'pipe'
});

serverProc.stdout.on('data', (d) => {
  // console.log(`[Server]: ${d.toString().trim()}`);
});

function fetchUrl(urlPath) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:${TEST_PORT}${urlPath}`, (res) => {
      let data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(data)
        });
      });
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('===========================================================');
  console.log('🧪 Memulai Automated Testing Website Portofolio...');
  console.log('===========================================================');

  // Berikan waktu server untuk listening
  await new Promise(r => setTimeout(r, 800));

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ [PASS] ${message}`);
      passed++;
    } else {
      console.error(`  ❌ [FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Test Endpoint Root (/)
    const resRoot = await fetchUrl('/');
    assert(resRoot.statusCode === 200, 'GET / mengembalikan status 200 OK');
    assert(resRoot.headers['content-type'].includes('text/html'), 'Content-Type / adalah text/html');
    const htmlStr = resRoot.body.toString('utf-8');
    assert(htmlStr.includes('Nabilah Sahda Firjatullah'), 'HTML memuat nama Nabilah Sahda Firjatullah');
    assert(htmlStr.includes('id="typewriter-text"'), 'HTML memuat elemen typewriter-text');
    assert(htmlStr.includes('id="projects"'), 'HTML memuat section #projects');
    assert(htmlStr.includes('id="prototype-studio"'), 'HTML memuat Interactive Prototype Studio');
    assert(htmlStr.includes('class="bg-dot-grid"'), 'HTML memuat background designer dot-grid');
    assert(htmlStr.includes('id="certification"'), 'HTML memuat section #certification');
    assert(htmlStr.includes('id="publications"'), 'HTML memuat section #publications');
    assert(htmlStr.includes('id="btn-hero-cv"') && htmlStr.includes('assets/CV-Nabilah-Sahda-Firjatullah.pdf'), 'HTML bagian Home memuat tombol CV');

    // 2. Test Stylesheet (/styles.css)
    const resCss = await fetchUrl('/styles.css');
    assert(resCss.statusCode === 200, 'GET /styles.css mengembalikan status 200 OK');
    assert(resCss.headers['content-type'].includes('text/css'), 'Content-Type styles.css adalah text/css');

    // 3. Test JavaScript Data (/data.js)
    const resData = await fetchUrl('/data.js');
    assert(resData.statusCode === 200, 'GET /data.js mengembalikan status 200 OK');
    assert(resData.headers['content-type'].includes('javascript'), 'Content-Type data.js adalah javascript');

    // 4. Test JavaScript Application Logic (/main.js)
    const resApp = await fetchUrl('/main.js');
    assert(resApp.statusCode === 200, 'GET /main.js mengembalikan status 200 OK');
    assert(resApp.headers['content-type'].includes('javascript'), 'Content-Type main.js adalah javascript');

    // 5. Test Asset Images, Favicon & Certificates
    const assetsToTest = [
      '/assets/favicon.svg',
      '/assets/avatar-nabilah.jpg',
      '/assets/Thumbnail.jpg',
      '/assets/project-agrofriend.jpg',
      '/assets/project-paddlepals.jpg',
      '/assets/cert-ept.jpg',
      '/assets/cert-bnsp.jpg',
      '/assets/cert-magang-diskominfo.jpg',
      '/assets/cert-msib-infinite-learning.jpg',
      '/assets/cert-msib-kemendikbud.jpg',
      '/assets/cert-myskill-ux-writing.jpg',
      '/assets/cert-myskill-figma.jpg',
      '/assets/cert-myskill-data-visualization.jpg',
      '/assets/cert-myskill-frontend.jpg',
      '/assets/cert-lomba-uiux-itase.jpg'
    ];

    for (const assetPath of assetsToTest) {
      const resAsset = await fetchUrl(assetPath);
      assert(resAsset.statusCode === 200 && resAsset.body.length > 0, `GET ${assetPath} tersedia (${resAsset.body.length} bytes)`);
    }

    // 6. Test CV PDF Endpoint
    const resCv = await fetchUrl('/assets/CV-Nabilah-Sahda-Firjatullah.pdf');
    assert(resCv.statusCode === 200 && resCv.body.length > 0, `GET /assets/CV-Nabilah-Sahda-Firjatullah.pdf tersedia (${resCv.body.length} bytes)`);
    assert(resCv.headers['content-type'] === 'application/pdf', 'Content-Type file CV adalah application/pdf');

    // 7. Test Non-Existent File (404)
    const res404 = await fetchUrl('/not-existing-file.html');
    assert(res404.statusCode === 404, 'GET file yang tidak ada mengembalikan 404 Not Found');

    // 7. Test Headless Edge Browser DOM & Script Execution
    console.log('\n🌐 Melakukan Browser Runtime Testing (Headless Edge)...');
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

    if (fs.existsSync(edgePath)) {
      const browserOutput = await new Promise((resolve) => {
        const proc = spawn(edgePath, [
          '--headless=new',
          '--dump-dom',
          `http://localhost:${TEST_PORT}/`
        ]);
        let out = '';
        proc.stdout.on('data', d => out += d.toString());
        proc.on('close', () => resolve(out));
      });

      assert(browserOutput.includes('Agrofriend - Smart Farming Companion'), 'Browser berhasil me-render project Agrofriend dari data.js');
      assert(browserOutput.includes('Peduli Gula - Diabetes Monitoring App'), 'Browser berhasil me-render project Peduli Gula dari data.js');
      assert(browserOutput.includes('assets/Thumbnail.jpg'), 'Browser berhasil memuat thumbnail Peduli Gula');
      assert(browserOutput.includes('Infinite Learning'), 'Browser berhasil me-render timeline pengalaman kerja');
      assert(browserOutput.includes('assets/cert-lomba-uiux-itase.jpg'), 'Browser berhasil me-render sertifikat lomba UI/UX ITASE 5.0');
      assert(browserOutput.includes('Semi Finalis UI/UX Design Competition'), 'Browser berhasil me-render prestasi Semi Finalis UI/UX');
      assert(browserOutput.includes('assets/cert-bnsp.jpg'), 'Browser berhasil me-render sertifikat BNSP Junior Web Programmer');
      assert(browserOutput.includes('assets/CV-Nabilah-Sahda-Firjatullah.pdf'), 'Browser berhasil memuat tautan file CV di bagian Home');
      assert(browserOutput.includes('https://doi.org/10.31849/j9z7z518'), 'Browser berhasil me-render publikasi jurnal UTAUT2 & TPB');
      assert(browserOutput.includes('https://doi.org/10.33005/santika.v6i1.949'), 'Browser berhasil me-render publikasi jurnal PRISMA SLR');
      assert(browserOutput.includes('https://doi.org/10.31004/innovative.v4i3.11768'), 'Browser berhasil me-render publikasi jurnal Logistock');
      assert(browserOutput.includes('https://doi.org/10.62017/tektonik.v1i2.662'), 'Browser berhasil me-render publikasi jurnal PPDIOO Wonoayu');
      assert(browserOutput.includes('https://doi.org/10.59188/jcs.v2i6.399'), 'Browser berhasil me-render publikasi jurnal Dampak Teknologi Digital');
      assert(browserOutput.includes('Terindeks SINTA 4') && browserOutput.includes('Terindeks SINTA 5'), 'Browser berhasil me-render keterangan indeks SINTA 4 dan SINTA 5 pada jurnal terakreditasi');
      assert((browserOutput.match(/pub-sinta-pill/g) || []).length === 2, 'Hanya 2 jurnal terakreditasi SINTA yang menampilkan badge SINTA');
      assert(browserOutput.includes('Requirement Gathering &amp; Elicitation') || browserOutput.includes('Requirement Gathering & Elicitation'), 'Browser berhasil me-render soft skill System Analyst');
      assert(browserOutput.includes('skills-bento-grid'), 'Browser berhasil me-render layout bento ringkas pada bagian Skills');
      assert(browserOutput.includes('M12 5a3 3 0 1 0-5.997'), 'Browser berhasil me-render icon otak pada Critical Thinking');
      assert(browserOutput.includes('mapping business processes, and designing system workflows'), 'Browser berhasil me-render deskripsi About Me terbaru');
      assert(browserOutput.includes('id="prototype-stage"') && browserOutput.includes('proto-device-phone'), 'Browser berhasil me-render simulasi prototipe interaktif');
      assert(browserOutput.includes('(Lulus)'), 'Browser berhasil me-render keterangan pendidikan kuliah Lulus');
    } else {
      console.log('  ⚠️ Edge path tidak ditemukan, melewatkan uji headless Edge.');
    }

    console.log('\n===========================================================');
    console.log(`📊 Hasil Testing: ${passed} Passed, ${failed} Failed`);
    console.log('===========================================================');

  } catch (err) {
    console.error('Error saat testing:', err);
    failed++;
  } finally {
    serverProc.kill();
    process.exit(failed > 0 ? 1 : 0);
  }
}

runTests();
