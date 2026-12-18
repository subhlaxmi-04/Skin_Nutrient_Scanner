# Skin Nutrients Scanner — Skin Nutrient Deficiency Identifier

An educational tool that helps students identify possible vitamin and mineral deficiencies affecting the skin. Built with plain HTML, CSS, and JavaScript. Runs directly on XAMPP Apache — no Node.js, npm, or build tools required.

---

## Project Structure

```
SkinDiseaseProject/
├── index.html          # Home page + upload/detect UI
├── login.html          # Login & sign-up page
├── assets/
│   └── hero-skin.jpg   # Hero section image
├── css/
│   ├── styles.css      # CSS variables, reset, base styles
│   ├── layout.css      # Header, footer, nav
│   ├── hero.css        # Hero section
│   ├── detect.css      # Upload card & prediction result
│   ├── features.css    # How-it-works & CTA sections
│   └── login.css       # Login / sign-up page styles
└── js/
    ├── diseases.js     # Disease data & prediction logic
    └── script.js       # Upload, drag-drop, analyze, render result
```

---

## Getting Started with XAMPP

1. Install [XAMPP](https://www.apachefriends.org/) if you haven't already.
2. Copy the `SkinDiseaseProject` folder into your XAMPP `htdocs` directory:
   ```
   C:\xampp\htdocs\SkinDiseaseProject\
   ```
3. Open the XAMPP Control Panel and start **Apache**.
4. Open your browser and go to:
   ```
   http://localhost/SkinDiseaseProject/login.html
   ```

---

## Features

- **Login & Sign-up** — client-side auth stored in `localStorage`. Supports guest access.
- **Image Upload** — drag & drop or click to upload a skin photo (JPG/PNG up to 10 MB).
- **AI Prediction** — deterministic placeholder model returns a disease name, confidence score, and severity badge.
- **Result Details** — symptoms, precautions, remedies, and doctor consultation advice.
- **Responsive Design** — works on desktop and mobile browsers.

---

## How the Prediction Works

This is a demo/educational tool. The "AI" is a deterministic hash function in `js/diseases.js`:

```js
function predictDisease(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++)
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const disease = diseases[hash % diseases.length];
  const confidence = 72 + (hash % 24); // always 72–95%
  return { disease, confidence };
}
```

The seed is derived from the last 200 characters of the image's base64 data URL, so the same image always returns the same result.

---

## Diseases Covered

| Disease | Severity |
|---|---|
| Acne Vulgaris | Mild |
| Eczema (Atopic Dermatitis) | Moderate |
| Psoriasis | Moderate |
| Melanoma (Suspected) | Serious |
| Ringworm (Tinea) | Mild |
| Vitiligo | Mild |

---

## Login Credentials (Demo)

- **Sign up** with any email and a password of at least 6 characters — the account is saved to `localStorage`.
- On return visits, use the same email and password to log in.
- Or click **Continue as guest** to skip login entirely.

> Passwords are stored in plain text in `localStorage` for demo purposes only. Do not use real passwords.

---

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript (ES6+)
- No frameworks, no build tools, no dependencies

---

## Disclaimer

Skin Nutrients Scanner is an **educational tool only**. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a licensed dermatologist for any skin concerns.
