// ── Image upload → nutrient deficiency result ─────────────────────────────
const dropZone    = document.getElementById('drop-zone');
const fileInput   = document.getElementById('file-input');
const previewImg  = document.getElementById('preview-img');
const uploadIcon  = document.getElementById('upload-icon');
const uploadHint  = document.getElementById('upload-hint');
const analyzeBtn  = document.getElementById('analyze-btn');
const resultSec   = document.getElementById('result-section');
const resetBtn    = document.getElementById('reset-btn');

let currentDataUrl = null;

if (dropZone && fileInput && analyzeBtn && resultSec) {

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      currentDataUrl = e.target.result;
      previewImg.src = currentDataUrl;
      previewImg.style.display = 'block';
      if (uploadIcon) uploadIcon.style.display = 'none';
      if (uploadHint) uploadHint.style.display = 'none';
      analyzeBtn.disabled = false;
      resultSec.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });

  analyzeBtn.addEventListener('click', () => {
    if (!currentDataUrl) return;
    analyzeBtn.disabled = true;
    analyzeBtn.innerHTML = '<span class="spinner"></span> Analysing…';

    setTimeout(() => {
      const seed = currentDataUrl.slice(-200);
      const { disease, confidence } = predictDisease(seed);
      showResult(disease, confidence, currentDataUrl);
      const prev = parseInt(localStorage.getItem('skinnutrientsscanner-scans') || '0', 10);
      localStorage.setItem('skinnutrientsscanner-scans', String(prev + 1));
      analyzeBtn.innerHTML = '✦ Analyze Nutrient from Photo';
      analyzeBtn.disabled = false;
    }, 1600);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentDataUrl = null;
      previewImg.style.display = 'none';
      previewImg.src = '';
      if (uploadIcon) uploadIcon.style.display = 'flex';
      if (uploadHint) uploadHint.style.display = 'block';
      analyzeBtn.disabled = true;
      resultSec.style.display = 'none';
      fileInput.value = '';
    });
  }
}

function severityBadgeClass(severity) {
  if (severity === 'Moderate') return 'badge-moderate';
  if (severity === 'Serious' || severity === 'Very Common') return 'badge-serious';
  return 'badge-mild';
}

function listItems(arr) {
  return arr.map(i => `<li>${i}</li>`).join('');
}

function showResult(nutrient, confidence, imgUrl) {
  if (!resultSec) return;
  document.getElementById('result-img').src = imgUrl;
  document.getElementById('result-name').textContent = nutrient.name;
  document.getElementById('result-desc').textContent = nutrient.description;
  document.getElementById('result-confidence-pct').textContent = confidence + '%';
  document.getElementById('confidence-fill').style.width = confidence + '%';
  document.getElementById('result-see-doctor').textContent = nutrient.seeDoctor;

  const sevBadge = document.getElementById('result-severity');
  sevBadge.textContent = nutrient.severity;
  sevBadge.className = 'badge ' + severityBadgeClass(nutrient.severity);

  document.getElementById('symptoms-list').innerHTML = listItems(nutrient.symptoms);
  document.getElementById('precautions-list').innerHTML = listItems(nutrient.precautions);
  document.getElementById('remedies-list').innerHTML = listItems(nutrient.remedies);

  resultSec.style.display = 'block';
  resultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('nav.main-nav a').forEach(link => {
  if (link.getAttribute('href') === window.location.pathname.split('/').pop() ||
      (link.getAttribute('href') === 'index.html' && (location.pathname.endsWith('/') || location.pathname.endsWith('index.html')))) {
    link.classList.add('active');
  }
});
