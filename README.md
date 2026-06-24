# 🚀 Riya Singh — Portfolio

> **An interactive space-themed portfolio** showcasing my projects, technical skills, internships, research work, and achievements as a Computer Science Engineering student and aspiring software developer.

[![GitHub Pages](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-blue?logo=github)](https://RSingh-07.github.io/riya-singh-portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## ✨ Features

- **Animated intro sequence** — Airlock doors, UFO descent with tractor beam, and character reveal built with vanilla JS and SVG animations
- **Space-themed design** — Deep-space colour palette, procedural star-field, and nebula glows rendered in SVG
- **Scroll-reveal animations** — Sections fade and slide into view using the IntersectionObserver API
- **Fully responsive** — Fluid layout with CSS Grid and `clamp()` typography that works on all screen sizes
- **No build step** — Pure HTML, CSS, and vanilla JavaScript; opens directly in any browser
- **Skippable intro** — `skip ⏵` button lets returning visitors jump straight to the content
- **Accessible** — Reduced-motion media query disables animations for users who prefer it

---

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| **Languages** | Java, Python, JavaScript, Dart, C |
| **Backend** | Spring Boot, Spring Security, Node.js / Express, Flask |
| **Mobile** | Flutter, Riverpod, Dio, MSAL |
| **Databases** | PostgreSQL, MySQL, MongoDB, Firebase |
| **Cloud** | Microsoft Azure (App Service, SignalR, Entra External ID) |
| **Data Science** | Python, Scikit-learn, Random Forest, Time-Series Analysis |
| **Frontend** | HTML5, CSS3, Vanilla JS, SVG animations |
| **Tools** | Git, GitHub, Postman, Swagger / OpenAPI |

---

## 📁 Project Structure

```
riya-singh-portfolio/
├── index.html              # Main entry point — clean semantic HTML
├── assets/
│   ├── css/
│   │   └── main.css        # All styles: tokens, reset, layout, components
│   └── js/
│       ├── background.js   # Procedural ambient star-field & nebula
│       ├── intro.js        # Full intro animation sequence
│       └── scroll-reveal.js# IntersectionObserver scroll animations
├── README.md
├── .gitignore
└── LICENSE
```

---

## 🚀 Setup & Local Development

No build tools or package managers required — this is a zero-dependency static site.

### Option 1 — Open directly in a browser

```bash
# Clone the repository
git clone https://github.com/RSingh-07/riya-singh-portfolio.git
cd riya-singh-portfolio

# Open in your default browser (macOS)
open index.html

# Open in your default browser (Linux)
xdg-open index.html

# Open in your default browser (Windows)
start index.html
```

### Option 2 — Serve with a local dev server (recommended)

Using Python (built-in):
```bash
python3 -m http.server 8080
# Visit http://localhost:8080
```

Using Node.js `serve`:
```bash
npx serve .
# Visit the URL shown in your terminal
```

Using VS Code Live Server extension — right-click `index.html` → **Open with Live Server**.

---

## 🌐 GitHub Pages Deployment

This project is configured for zero-configuration GitHub Pages deployment.

### Steps

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial portfolio deployment"
   git push origin main
   ```

2. In your GitHub repository, go to **Settings → Pages**.

3. Under **Source**, select **Deploy from a branch**.

4. Choose branch: **`main`**, folder: **`/ (root)`**.

5. Click **Save**. Your site will be live at:
   ```
   https://RSingh-07.github.io/riya-singh-portfolio
   ```

> **Note:** GitHub Pages may take 1–3 minutes to build after the first push. Subsequent deploys are faster.

---

## 👩‍💻 Skills

### Languages
`Java` `Python` `JavaScript` `Dart` `C`

### Backend & Frameworks
`Spring Boot` `Spring Security` `Node.js / Express` `Flask` `Microservices` `REST APIs` `JWT` `RBAC`

### Mobile & Frontend
`Flutter` `Riverpod` `Dio` `MSAL` `HTML5` `CSS3`

### Databases
`MySQL` `PostgreSQL` `MongoDB` `Firebase Realtime DB`

### Cloud & DevOps
`Azure App Service` `Azure SignalR` `Entra External ID` `GitHub Actions`

### Data Science
`Scikit-learn` `Random Forest` `Feature Engineering` `Time-Series Analysis` `Machine Learning`

---

## 📦 Featured Projects

### 🛒 Magcoff SmartCart — *Active Development*
A full-stack retail mobile app pairing smart-cart hardware with a Flutter client.  
**Tech:** Flutter · Node.js · MongoDB Atlas · Azure SignalR · Entra External ID  
🔗 [magcoff-backend](https://github.com/RSingh-07/magcoff-backend)

### 🫁 Smart Hypoxia Prediction — *Under Review — ICIMBRE Conference*
An ML early-warning pipeline for ICU hypoxia detection using SpO₂, heart-rate, and blood-pressure time-series from ~300 patients. Delivers a 120-second prediction lead time.  
**Tech:** Python · Scikit-learn · Random Forest · Time-Series Analysis  
🔗 [Smart_hypoxia_prediction](https://github.com/RSingh-07/Smart_hypoxia_prediction)

---

## 💼 Experience

### IT Intern, Software Engineering — Clover Infotech *(Jan 2026 – Mar 2026)*
- Architected a microservices-based banking platform with 8+ RESTful APIs using Java, Spring Boot, MySQL, Spring Security, and JWT
- Designed OpenAPI/Swagger contracts, implemented RBAC, DTO layers, and exception handling

### Software Engineer Intern — Indzone Tech Pvt. Ltd. *(Nov 2025 – Jun 2026)*
- Engineered Magcoff SmartCart (Flutter + Node.js + MongoDB Atlas + Azure) with real-time cart sync via Azure SignalR
- Built a full-stack e-commerce platform (Flask + PostgreSQL) and a Flutter pet-services app with Firebase auth on Azure App Service

---

## 🔮 Future Enhancements

- [ ] Add a **resume download** button with PDF asset
- [ ] **Dark/Light mode** toggle (currently dark-only)
- [ ] **NutriStop** project card once repository is public
- [ ] Animate skill chips with a typing / reveal effect
- [ ] Add **GitHub Actions** workflow for automated Pages deployment
- [ ] Integrate a **contact form** backed by a serverless function

---

## 📬 Contact

| Channel | Details |
|---|---|
| **Email** | [537riya@gmail.com](mailto:537riya@gmail.com) |
| **Phone** | [+91 74833 56537](tel:+917483356537) |
| **GitHub** | [RSingh-07](https://github.com/RSingh-07) |
| **LinkedIn** | [riya-singh7](https://www.linkedin.com/in/riya-singh7) |

---

<p align="center">
  <sub>TRANSMISSION ENDS // © 2026 RIYA SINGH</sub>
</p>
