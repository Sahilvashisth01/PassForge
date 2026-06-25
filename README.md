# 🔐 PassForge — Password Generator

> A modern, responsive password generator web application built with pure HTML, CSS, and Vanilla JavaScript. No frameworks, no dependencies — just clean code.

---

## 📋 Table of Contents

- [Objective](#objective)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation & Running Locally](#installation--running-locally)
- [How It Works](#how-it-works)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Netlify Deployment](#netlify-deployment)
- [Vercel Deployment](#vercel-deployment)
- [Screenshots](#screenshots)
- [Live Demo](#live-demo)
- [Author](#author)

---

## 🎯 Objective

Create a **secure, responsive web application** that generates random passwords based on user-selected criteria. This project demonstrates core JavaScript concepts including DOM manipulation, event handling, randomness, and modern CSS techniques.

---

## ✨ Features

### Core Features
- 🎚️ **Length Slider** — Set password length from 6 to 30 characters using a slider or number input (both stay in sync)
- ☑️ **Character Type Selection** — Choose from:
  - Uppercase Letters (A–Z)
  - Lowercase Letters (a–z)
  - Numbers (0–9)
  - Special Characters (!@#$%^&*...)
- 🔒 **Guaranteed Variety** — Generated password always contains at least one character from every selected type
- 📋 **Copy to Clipboard** — One-click copy with an animated success toast
- 💪 **Strength Indicator** — Animated bar showing Weak / Medium / Strong based on length and variety
- ⚠️ **Input Validation** — Clear error messages for invalid inputs

### Bonus Features
- 👁️ **Show / Hide Password** — Toggle password visibility with blur effect
- 🔄 **Regenerate Button** — Re-generate with the same settings in one click
- 🌙 **Dark / Light Mode** — Theme toggle with preference saved to localStorage
- ⌨️ **Keyboard Shortcut** — Press `Ctrl + Enter` (or `Cmd + Enter`) to generate
- ♿ **Accessibility** — Full ARIA labels, keyboard navigation, focus-visible styles, reduced-motion support

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure, accessibility attributes |
| **CSS3** | Custom properties, Flexbox, animations, media queries |
| **Vanilla JavaScript** | All logic — no frameworks or libraries |
| **Google Fonts** | Inter (UI) + JetBrains Mono (password display) |

> ✅ Zero external JavaScript dependencies  
> ✅ No React, Vue, Angular, jQuery, Bootstrap  

---

## 📁 Project Structure

```
password-generator/
│
├── index.html      ← Semantic HTML structure & accessibility
├── style.css       ← All styling (dark/light mode, responsive)
├── script.js       ← All JavaScript logic
└── README.md       ← This file
```

---

## 💻 Installation & Running Locally

### Option 1 — Open directly (simplest)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/password-generator.git
   ```
2. Navigate into the folder:
   ```bash
   cd password-generator
   ```
3. Open `index.html` in any modern browser:
   - Double-click `index.html`, **OR**
   - Drag it into your browser window

> ✅ No build step, no `npm install`, no server required.

### Option 2 — VS Code Live Server (recommended for development)

1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Open the `password-generator` folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. The app opens at `http://127.0.0.1:5500`

> 💡 Live Server auto-refreshes the browser when you save a file.

### Option 3 — Python local server

```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

---

## ⚙️ How It Works

### Password Generation Algorithm

```
1. Collect all selected character sets into a single pool
2. Guarantee at least 1 character from each selected type
3. Fill remaining slots with random characters from the full pool
4. Shuffle all characters using the Fisher-Yates algorithm
5. Return the final password string
```

### Strength Calculation

| Condition | Points |
|-----------|--------|
| Length ≥ 16 | +2 |
| Length ≥ 10 | +1 |
| Each character type selected | +1 (×4 max) |

| Total Score | Strength |
|-------------|----------|
| 0 – 2 | 🔴 Weak |
| 3 – 4 | 🟡 Medium |
| 5 – 6 | 🟢 Strong |

### Key JavaScript Functions

| Function | Description |
|----------|-------------|
| `generatePassword()` | Main function — builds the password |
| `getRandomUppercase()` | Returns a random A-Z character |
| `getRandomLowercase()` | Returns a random a-z character |
| `getRandomNumber()` | Returns a random 0-9 character |
| `getRandomSymbol()` | Returns a random symbol character |
| `calculateStrength(length, typeCount)` | Returns 'weak', 'medium', or 'strong' |
| `copyPassword()` | Copies to clipboard with fallback |
| `validateInputs()` | Returns true/false with error messages |
| `togglePasswordVisibility()` | Blurs or reveals the password |
| `toggleTheme()` | Switches dark/light mode |

---

## 🚀 GitHub Pages Deployment

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: PassForge password generator"
   git remote add origin https://github.com/YOUR_USERNAME/password-generator.git
   git push -u origin main
   ```

2. Go to your repository on GitHub

3. Click **Settings** → scroll to **Pages** (left sidebar)

4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`

5. Click **Save**

6. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/password-generator/
   ```
   *(May take 1–2 minutes to go live)*

---

## 🌐 Netlify Deployment

### Method A — Drag & Drop (No account needed)
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire `password-generator` folder onto the page
3. Netlify instantly gives you a live URL

### Method B — Connect GitHub
1. Sign up / log in at [netlify.com](https://netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Connect your GitHub account and select the repository
4. Build settings:
   - Build command: *(leave empty)*
   - Publish directory: `.` (root)
5. Click **Deploy site**

---

## ▲ Vercel Deployment

1. Sign up / log in at [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Framework Preset: **Other**
5. Root Directory: `./` (or wherever your `index.html` is)
6. Click **Deploy**

---

## 📸 Screenshots

> *Add screenshots here after deployment*

| Dark Mode | Light Mode |
|-----------|------------|
| ![Dark Mode Screenshot](screenshots/dark.png) | ![Light Mode Screenshot](screenshots/light.png) |

---

## 🔗 Live Demo

> 🌐 **[Live Demo Link — add after deployment]**

---

## 👨‍💻 Author

**Your Name**  
Roll No: XXXXXXXX  
Department: Computer Science  
College: Your College Name  

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> 💡 **Tip for evaluators:** All passwords are generated locally in the browser using JavaScript's `Math.random()`. No data is ever sent to any server.
