(function () {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const previewImg = document.getElementById("preview-img");
  const uploadIcon = document.getElementById("upload-icon");
  const uploadHint = document.getElementById("upload-hint");
  const scanOverlay = document.getElementById("scan-overlay");
  const resetBtn = document.getElementById("reset-btn");
  const symptomGrid = document.getElementById("symptom-checklist");
  const analyzeBtn = document.getElementById("run-analysis-btn");
  const submitBtn = document.getElementById("bar-submit-btn");
  const clearSymptomsBtn = document.getElementById("clear-symptoms-btn");
  const resultBox = document.getElementById("analysis-results");
  const requiredMsg = document.getElementById("symptom-required-msg");
  const analysisOverlay = document.getElementById("analysis-overlay");

  if (!symptomGrid) return;

  let imageUploaded = false;
  let uploadedImageData = null;

  SYMPTOM_CHECKLIST.forEach((sym) => {
    const label = document.createElement("label");
    label.className = "symptom-check-item";
    label.innerHTML = `<input type="checkbox" value="${sym.id}" /><span>${sym.label}</span>`;
    symptomGrid.appendChild(label);
  });

  function getSelectedSymptoms() {
    return [...symptomGrid.querySelectorAll("input:checked")].map((c) => c.value);
  }

  function getLifestyle() {
    return {
      diet: document.getElementById("lifestyle-diet")?.value || "balanced",
      sleep: document.getElementById("lifestyle-sleep")?.value || "good",
      water: document.getElementById("lifestyle-water")?.value || "enough",
      stress: document.getElementById("lifestyle-stress")?.value || "low",
    };
  }

  function updateAnalyzeBtn() {
    if (analyzeBtn) analyzeBtn.disabled = getSelectedSymptoms().length === 0;
  }

  symptomGrid.addEventListener("change", updateAnalyzeBtn);

  function showImageScanAnimation() {
    if (!scanOverlay) return;
    scanOverlay.classList.add("active");
    scanOverlay.querySelector(".scan-status").textContent = "Analyzing Skin...";
    setTimeout(() => {
      scanOverlay.classList.remove("active");
      scanOverlay.querySelector(".scan-status").textContent = "Image saved for demo ✓";
    }, 2200);
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedImageData = e.target.result;
      previewImg.src = e.target.result;
      previewImg.style.display = "block";
      if (uploadIcon) uploadIcon.style.display = "none";
      if (uploadHint) uploadHint.style.display = "none";
      imageUploaded = true;
      showImageScanAnimation();
    };
    reader.readAsDataURL(file);
  }

  if (dropZone && fileInput) {
    dropZone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => handleFile(e.target.files[0]));
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZone.classList.add("dragover");
    });
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.classList.remove("dragover");
      handleFile(e.dataTransfer.files[0]);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      previewImg.style.display = "none";
      previewImg.src = "";
      uploadedImageData = null;
      if (uploadIcon) uploadIcon.style.display = "flex";
      if (uploadHint) uploadHint.style.display = "block";
      fileInput.value = "";
      imageUploaded = false;
    });
  }

  function severityClass(s) {
    if (s === "Moderate") return "badge-moderate";
    if (s === "Serious") return "badge-serious";
    return "badge-mild";
  }

  function isSevere(severity) {
    return severity === "Moderate" || severity === "Serious";
  }

  function renderDoctorBlock() {
    const list = typeof REFERRAL_DOCTORS !== "undefined" ? REFERRAL_DOCTORS : [];
    if (!list.length) return "";
    return `
      <div class="stm-info-box stm-info-box-wide doctor-contact-box">
        <div class="stm-info-title">📞 If severe — contact a doctor</div>
        <p class="doctor-contact-note">Consult a specialist if symptoms are worsening or do not improve with diet changes.</p>
        <ul class="doctor-contact-list">
          ${list
            .map(
              (d) => `
            <li class="doctor-contact-item">
              <strong>${d.name}</strong>
              <span>📱 ${d.phone}</span>
              <span>🏥 ${d.hospital}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>`;
  }

  function renderLifestyleDisclaimer() {
    const lifestyle = getLifestyle();
    let disclaimers = [];
    
    // Analyze lifestyle data and create disclaimers
    if (lifestyle.diet === "vegetarian" || lifestyle.diet === "vegan") {
      disclaimers.push({ type: "warning", text: `${lifestyle.diet.charAt(0).toUpperCase() + lifestyle.diet.slice(1)} diet - Monitor B12, Iron, and Protein intake` });
    }
    if (lifestyle.diet === "low_protein") {
      disclaimers.push({ type: "danger", text: "Low protein intake - May affect skin healing and hair health" });
    }
    if (lifestyle.sleep === "poor") {
      disclaimers.push({ type: "danger", text: "Poor sleep (< 6 hours) - Can worsen skin conditions and nutrient absorption" });
    } else {
      disclaimers.push({ type: "good", text: "Good sleep (7-8 hours) - Supports healthy skin regeneration" });
    }
    if (lifestyle.water === "low" || lifestyle.water === "dehydrated" || lifestyle.water === "irregular") {
      disclaimers.push({ type: "danger", text: "Low water intake - Dehydration affects skin health and nutrient transport" });
    } else if (lifestyle.water === "enough") {
      disclaimers.push({ type: "good", text: "Good water intake (8+ glasses) - Supports healthy skin hydration" });
    }
    if (lifestyle.stress === "high") {
      disclaimers.push({ type: "warning", text: "High stress levels - Can worsen acne and slow nutrient absorption" });
    } else {
      disclaimers.push({ type: "good", text: "Low stress levels - Supports healthy skin and nutrient balance" });
    }

    if (!disclaimers.length) return "";

    return `
      <div class="lifestyle-disclaimer-box glow-card">
        <div class="lifestyle-disclaimer-title">📊 Your Lifestyle Data Analysis</div>
        <div class="lifestyle-disclaimers">
          ${disclaimers.map(d => `
            <div class="lifestyle-disclaimer ${d.type}">
              <span class="disclaimer-icon">${d.type === 'good' ? '✅' : d.type === 'warning' ? '⚠️' : '🚨'}</span>
              <span class="disclaimer-text">${d.text}</span>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  function renderResults(matches, selectedCount) {
    if (!resultBox) return;

    if (!matches.length) {
      resultBox.innerHTML = `<div class="symptom-no-match"><p>No match found. Select more symptoms related to your skin.</p></div>`;
      resultBox.style.display = "block";
      return;
    }

    let html = `
      <div class="symptom-result-header glow-card">
        <span class="symptom-result-label">✦ Possible Nutrient Deficiencies</span>
        <span class="symptom-result-sub">${selectedCount} symptom${selectedCount > 1 ? "s" : ""} selected · Top ${matches.length} results</span>
      </div>`;

    // Add uploaded image if available
    if (uploadedImageData) {
      html += `
        <div class="uploaded-image-display glow-card">
          <div class="uploaded-image-title">📸 Your Uploaded Image</div>
          <img src="${uploadedImageData}" alt="Uploaded skin image" class="uploaded-image-preview" />
        </div>`;
    }

    html += renderLifestyleDisclaimer();

    matches.forEach((m, i) => {
      const rank = i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉";
      html += `
        <div class="analysis-result-card glow-card ${i === 0 ? "top-result" : ""}">
          <div class="stm-match-header">
            <div>
              <div class="stm-rank">${rank} ${m.name}</div>
              <span class="badge ${severityClass(m.severity)}">${m.severity} severity</span>
            </div>
            <div class="stm-confidence">
              <div class="stm-conf-num">${m.confidence}%</div>
              <div class="stm-conf-label">confidence</div>
            </div>
          </div>
          <div class="confidence-bar"><div class="confidence-fill" style="width:${m.confidence}%"></div></div>
          <p class="stm-desc">${m.description}</p>
          <div class="stm-info-grid">
            <div class="stm-info-box">
              <div class="stm-info-title">✓ Symptoms matched</div>
              <ul>${m.matchedLabels.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>
            <div class="stm-info-box">
              <div class="stm-info-title">🥗 Recommended foods</div>
              <ul>${m.foods.map((f) => `<li>${f}</li>`).join("")}</ul>
            </div>
            <div class="stm-info-box stm-info-box-wide">
              <div class="stm-info-title">💡 Daily health tips</div>
              <ul>${m.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
            </div>
            ${isSevere(m.severity) ? renderDoctorBlock() : ""}
          </div>
        </div>`;
    });

    html += `<p class="scanner-disclaimer">This tool is for educational purposes only and is not a medical diagnosis system.</p>`;
    resultBox.innerHTML = html;
    resultBox.style.display = "block";
    resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function runAnalysis() {
    const selected = getSelectedSymptoms();
    if (!selected.length) {
      if (requiredMsg) requiredMsg.style.display = "block";
      return;
    }
    if (requiredMsg) requiredMsg.style.display = "none";

    const incrementScan = () => {
      const prev = parseInt(localStorage.getItem('skinnutrientsscanner-scans') || '0', 10);
      localStorage.setItem('skinnutrientsscanner-scans', String(prev + 1));
    };

    if (analysisOverlay) {
      analysisOverlay.classList.add("active");
      let p = 0;
      const bar = analysisOverlay.querySelector(".analysis-progress-fill");
      const interval = setInterval(() => {
        p += 8;
        if (bar) bar.style.width = Math.min(p, 100) + "%";
      }, 120);
      setTimeout(() => {
        clearInterval(interval);
        if (bar) bar.style.width = "100%";
        setTimeout(() => analysisOverlay.classList.remove("active"), 400);
        const matches = analyzeNutrients(selected, getLifestyle());
        renderResults(matches, selected.length);
        incrementScan();
      }, 1800);
    } else {
      const matches = analyzeNutrients(selected, getLifestyle());
      renderResults(matches, selected.length);
      incrementScan();
    }
  }

  if (analyzeBtn) analyzeBtn.addEventListener("click", runAnalysis);
  if (submitBtn) submitBtn.addEventListener("click", runAnalysis);

  if (clearSymptomsBtn) {
    clearSymptomsBtn.addEventListener("click", () => {
      symptomGrid.querySelectorAll("input").forEach((c) => (c.checked = false));
      updateAnalyzeBtn();
      resultBox.style.display = "none";
      resultBox.innerHTML = "";
    });
  }

  document.getElementById("bar-reset-btn")?.addEventListener("click", () => {
    resetBtn?.click();
    symptomGrid.querySelectorAll("input").forEach((c) => (c.checked = false));
    ["lifestyle-diet", "lifestyle-sleep", "lifestyle-water", "lifestyle-stress"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.selectedIndex = 0;
    });
    updateAnalyzeBtn();
    resultBox.style.display = "none";
    resultBox.innerHTML = "";
  });

  updateAnalyzeBtn();
})();
