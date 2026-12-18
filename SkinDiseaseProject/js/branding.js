(function () {
  const BRAND_HTML =
    '<div class="logo-icon">🥗</div> Skin Nutrients <span class="accent">Scanner</span>';

  document.querySelectorAll(".logo").forEach((el) => {
    el.innerHTML = BRAND_HTML;
  });

  document.querySelectorAll(".site-brand .brand-text").forEach((el) => {
    el.innerHTML =
      '<span class="b-skin">Skin</span> <span class="b-detect">Nutrients</span> <span class="b-ai">Scanner</span>';
  });

  const walk = (root) => {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (/SkinDetect|DetectX|DermaScan/i.test(n.textContent)) {
        n.textContent = n.textContent
          .replace(/SkinDetect\s*X\s*AI/gi, "Skin Nutrients Scanner")
          .replace(/SkinDetectX\s*AI/gi, "Skin Nutrients Scanner")
          .replace(/DermaScanAI/gi, "Skin Nutrients Scanner");
      }
    }
  };
  walk(document.body);
  if (document.title) {
    document.title = document.title
      .replace(/SkinDetect\s*X\s*AI/gi, "Skin Nutrients Scanner")
      .replace(/SkinDetectX\s*AI/gi, "Skin Nutrients Scanner");
  }

  document.querySelectorAll('nav.main-nav a[href="diseases.html"]').forEach((a) => {
    if (/skin disease/i.test(a.textContent)) a.textContent = "Nutrient Deficiencies";
  });
})();
