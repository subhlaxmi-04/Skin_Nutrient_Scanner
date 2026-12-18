// ── Nutrient Symptom Checker UI ───────────────────────────────────────────
(function () {
  const tagsContainer = document.getElementById("symptom-tags");
  const checkBtn = document.getElementById("check-symptoms-btn");
  const clearBtn = document.getElementById("clear-symptoms-btn");
  const resultBox = document.getElementById("symptom-result");

  const descTextarea = document.getElementById("user-description");
  const parseDescBtn = document.getElementById("parse-desc-btn");
  const clearDescBtn = document.getElementById("clear-desc-btn");
  const descFeedback = document.getElementById("desc-feedback");

  if (!tagsContainer) return;

  allSymptomTags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.className = "symptom-tag";
    btn.dataset.id = tag.id;
    btn.textContent = tag.label;
    btn.addEventListener("click", () => {
      btn.classList.toggle("selected");
      updateCheckBtn();
    });
    tagsContainer.appendChild(btn);
  });

  function updateCheckBtn() {
    const selected = tagsContainer.querySelectorAll(".symptom-tag.selected");
    checkBtn.disabled = selected.length === 0;
  }

  function getSelectedIds() {
    return [...tagsContainer.querySelectorAll(".symptom-tag.selected")].map(
      (b) => b.dataset.id
    );
  }

  if (parseDescBtn) {
    parseDescBtn.addEventListener("click", () => {
      const text = descTextarea.value.trim().toLowerCase();
      if (!text) return;

      const matched = [];
      allSymptomTags.forEach((tag) => {
        const hits = tag.keywords.filter((kw) => text.includes(kw.toLowerCase()));
        if (hits.length > 0) matched.push(tag.id);
      });

      const plainMap = {
        pale: "pale_skin",
        paleness: "pale_skin",
        washed: "pale_skin",
        yellow: "yellowish_skin",
        sallow: "yellowish_skin",
        dark circle: "dark_circles",
        tired: "dark_circles",
        bruise: "bruising",
        bruising: "bruising",
        dry: "dry_flaky",
        flaky: "dry_flaky",
        rough: "rough_bumps",
        bumpy: "rough_bumps",
        goosebump: "rough_bumps",
        crack: "cracked_skin",
        cracked: "cracked_skin",
        itch: "itchy_rash",
        rash: "itchy_rash",
        pimple: "acne_bumps",
        acne: "acne_bumps",
        heal: "slow_healing",
        healing: "slow_healing",
        nail: "brittle_nails",
        brittle: "brittle_nails",
        gum: "bleeding_gums",
        bleed: "bleeding_gums",
        mouth: "mouth_sores",
        tongue: "mouth_sores",
        hair: "hair_loss",
        bald: "hair_loss",
        tingling: "tingling",
        numb: "tingling",
        dull: "fatigue_look",
        fatigue: "fatigue_look",
        patch: "dark_patches",
        spot: "dark_patches",
      };

      Object.entries(plainMap).forEach(([word, tagId]) => {
        if (text.includes(word) && !matched.includes(tagId)) matched.push(tagId);
      });

      if (!matched.length) {
        descFeedback.innerHTML = `<span class="desc-feedback-none">🤔 Couldn't detect specific symptoms. Try describing your skin (e.g. pale, dry, bruising) or select tags below.</span>`;
        descFeedback.style.display = "block";
        return;
      }

      tagsContainer.querySelectorAll(".symptom-tag").forEach((btn) => {
        if (matched.includes(btn.dataset.id)) btn.classList.add("selected");
      });
      updateCheckBtn();

      const tagLabels = matched
        .map((id) => {
          const t = allSymptomTags.find((t) => t.id === id);
          return t ? `<span class="desc-tag-pill">${t.label}</span>` : "";
        })
        .join("");
      descFeedback.innerHTML = `<span class="desc-feedback-ok">✅ Detected ${matched.length} symptom${matched.length > 1 ? "s" : ""} from your description:</span><div class="desc-detected-tags">${tagLabels}</div>`;
      descFeedback.style.display = "block";
      document.getElementById("symptom-tags").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  if (clearDescBtn) {
    clearDescBtn.addEventListener("click", () => {
      descTextarea.value = "";
      descFeedback.style.display = "none";
      descFeedback.innerHTML = "";
    });
  }

  checkBtn.addEventListener("click", () => {
    const ids = getSelectedIds();
    const matches = checkSymptoms(ids);
    renderSymptomResult(matches, ids.length);
  });

  clearBtn.addEventListener("click", () => {
    tagsContainer.querySelectorAll(".symptom-tag.selected").forEach((b) => b.classList.remove("selected"));
    updateCheckBtn();
    resultBox.style.display = "none";
    resultBox.innerHTML = "";
  });

  function severityClass(s) {
    if (s === "Moderate") return "badge-moderate";
    return "badge-mild";
  }

  function renderSymptomResult(matches, selectedCount) {
    resultBox.innerHTML = "";

    if (!matches.length) {
      resultBox.innerHTML = `
        <div class="symptom-no-match">
          <div style="font-size:2rem;margin-bottom:0.5rem;">🤔</div>
          <p>No strong matches found. Try selecting more skin symptoms or add a clearer description above.</p>
        </div>`;
      resultBox.style.display = "block";
      return;
    }

    const topMatch = matches[0];
    const confidence = Math.min(95, Math.round((topMatch.score / (selectedCount * 1.5)) * 100 + 55));

    let html = `
      <div class="symptom-result-header">
        <span class="symptom-result-label">✦ Nutrient deficiency results</span>
        <span class="symptom-result-sub">${selectedCount} symptom${selectedCount > 1 ? "s" : ""} analysed · ${matches.length} possible match${matches.length > 1 ? "es" : ""}</span>
      </div>

      <div class="symptom-top-match">
        <div class="stm-match-header">
          <div>
            <div class="stm-rank">${topMatch.icon || "🥇"} Most Likely Deficiency</div>
            <h3 class="stm-name">${topMatch.name}</h3>
            <span class="badge ${severityClass(topMatch.severity)}" style="font-size:0.72rem;">${topMatch.severity}</span>
          </div>
          <div class="stm-confidence">
            <div class="stm-conf-num">${confidence}%</div>
            <div class="stm-conf-label">match</div>
          </div>
        </div>
        <p class="stm-desc">${topMatch.description}</p>
        <div class="confidence-bar" style="margin-bottom:1.25rem;">
          <div class="confidence-fill" style="width:${confidence}%;transition:width 0.8s ease;"></div>
        </div>
        <div class="stm-info-grid">
          <div class="stm-info-box">
            <div class="stm-info-title">🩺 Common skin symptoms</div>
            <ul>${topMatch.symptoms.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>
          <div class="stm-info-box stm-info-box-wide">
            <div class="stm-info-title">🥗 Foods to improve it</div>
            <ul>${topMatch.foods.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>
        </div>
        <div class="stm-doctor">💡 <strong>Tip:</strong> ${topMatch.seeDoctor}</div>
      </div>`;

    if (matches.length > 1) {
      html += `<div class="stm-other-title">Other possible deficiencies</div><div class="stm-other-grid">`;
      matches.slice(1).forEach((m, i) => {
        const conf2 = Math.max(30, confidence - (i + 1) * 18);
        html += `
          <div class="stm-other-card">
            <div class="stm-other-name">${m.icon || ""} ${m.name}</div>
            <span class="badge ${severityClass(m.severity)}" style="font-size:0.7rem;">${m.severity}</span>
            <div class="confidence-bar" style="margin-top:0.6rem;">
              <div class="confidence-fill" style="width:${conf2}%;transition:width 0.8s ease;"></div>
            </div>
            <div style="font-size:0.7rem;color:#64748b;margin-top:0.3rem;">${conf2}% match</div>
          </div>`;
      });
      html += `</div>`;
    }

    html += `<p class="symptom-disclaimer">⚠ This is an educational tool only. Always consult a doctor or nutritionist for proper diagnosis and blood tests.</p>`;

    resultBox.innerHTML = html;
    resultBox.style.display = "block";
    resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }
})();
