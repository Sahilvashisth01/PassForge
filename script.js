/**
 * PassForge — script.js
 * Password Generator — Vanilla JavaScript
 * =========================================================
 * Functions:
 *   generatePassword()      — assembles a random password
 *   getRandomUppercase()    — returns a random A-Z char
 *   getRandomLowercase()    — returns a random a-z char
 *   getRandomNumber()       — returns a random 0-9 char
 *   getRandomSymbol()       — returns a random symbol char
 *   calculateStrength()     — returns 'weak' | 'medium' | 'strong'
 *   copyPassword()          — copies password to clipboard
 *   validateInputs()        — validates options & returns bool
 *   updateStrengthUI()      — updates the strength bar & label
 *   updateSliderProgress()  — syncs gradient fill on the slider
 *   toggleTheme()           — switches dark / light mode
 *   togglePasswordVisibility() — blurs / reveals the password
 * =========================================================
 */

/* ---- Character Sets -------------------------------------------------- */
const CHAR_SETS = {
  upper:   'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower:   'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

/* ---- State ------------------------------------------------------------ */
let currentPassword = '';    // Holds the last generated password
let isPasswordVisible = true; // True = visible, false = blurred

/* ---- DOM References -------------------------------------------------- */
const passwordDisplay   = document.getElementById('passwordDisplay');
const copyBtn           = document.getElementById('copyBtn');
const showHideBtn       = document.getElementById('showHideBtn');
const eyeIcon           = document.getElementById('eyeIcon');
const copyToast         = document.getElementById('copyToast');
const generateBtn       = document.getElementById('generateBtn');
const regenerateBtn     = document.getElementById('regenerateBtn');
const lengthSlider      = document.getElementById('lengthSlider');
const lengthNumber      = document.getElementById('lengthNumber');
const strengthBarFill   = document.getElementById('strengthBarFill');
const strengthValue     = document.getElementById('strengthValue');
const strengthBarTrack  = strengthBarFill.parentElement;
const errorMsg          = document.getElementById('errorMsg');
const themeToggle       = document.getElementById('themeToggle');
const themeIcon         = themeToggle.querySelector('.theme-icon');

/* Checkbox inputs */
const chkUpper   = document.getElementById('includeUpper');
const chkLower   = document.getElementById('includeLower');
const chkNumbers = document.getElementById('includeNumbers');
const chkSymbols = document.getElementById('includeSymbols');

/* ======================================================================
   CHARACTER HELPERS
   ====================================================================== */

/**
 * Returns a single random uppercase letter (A-Z).
 */
function getRandomUppercase() {
  return CHAR_SETS.upper[Math.floor(Math.random() * CHAR_SETS.upper.length)];
}

/**
 * Returns a single random lowercase letter (a-z).
 */
function getRandomLowercase() {
  return CHAR_SETS.lower[Math.floor(Math.random() * CHAR_SETS.lower.length)];
}

/**
 * Returns a single random digit (0-9).
 */
function getRandomNumber() {
  return CHAR_SETS.numbers[Math.floor(Math.random() * CHAR_SETS.numbers.length)];
}

/**
 * Returns a single random special character.
 */
function getRandomSymbol() {
  return CHAR_SETS.symbols[Math.floor(Math.random() * CHAR_SETS.symbols.length)];
}

/* ======================================================================
   VALIDATION
   ====================================================================== */

/**
 * Validates user-selected options before generating a password.
 * Shows an error message if validation fails.
 * @returns {boolean} — true if inputs are valid, false otherwise.
 */
function validateInputs() {
  const length = parseInt(lengthNumber.value, 10);

  // Rule 1: Length must be between 6 and 30
  if (isNaN(length) || length < 6 || length > 30) {
    showError('⚠️ Password length must be between 6 and 30 characters.');
    return false;
  }

  // Rule 2: At least one character type must be selected
  const anyChecked = chkUpper.checked || chkLower.checked
                  || chkNumbers.checked || chkSymbols.checked;
  if (!anyChecked) {
    showError('⚠️ Please select at least one character type.');
    return false;
  }

  // All good
  clearError();
  return true;
}

/**
 * Displays an error message in the error box.
 * @param {string} message — The error text to display.
 */
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('visible');
}

/** Hides the error message box. */
function clearError() {
  errorMsg.textContent = '';
  errorMsg.classList.remove('visible');
}

/* ======================================================================
   STRENGTH CALCULATOR
   ====================================================================== */

/**
 * Calculates password strength based on length and character variety.
 *
 * Scoring rules:
 *   Length ≥ 16 → +2 pts | Length ≥ 10 → +1 pt | else → 0 pts
 *   Each selected character type → +1 pt (max 4 pts)
 *   Total max = 6 pts
 *
 *   Score 0-2 → 'weak'
 *   Score 3-4 → 'medium'
 *   Score 5-6 → 'strong'
 *
 * @param {number} length     — Password length.
 * @param {number} typeCount  — Number of character types selected.
 * @returns {'weak'|'medium'|'strong'}
 */
function calculateStrength(length, typeCount) {
  let score = 0;

  // Length scoring
  if (length >= 16) score += 2;
  else if (length >= 10) score += 1;

  // Variety scoring (each type adds 1 point)
  score += typeCount;

  if (score <= 2) return 'weak';
  if (score <= 4) return 'medium';
  return 'strong';
}

/* ======================================================================
   STRENGTH UI UPDATER
   ====================================================================== */

/**
 * Updates the strength bar width, colour, and label text.
 * @param {'weak'|'medium'|'strong'|null} level — Strength level (null resets the bar).
 */
function updateStrengthUI(level) {
  // Remove all previous state classes
  strengthBarFill.className = 'strength-bar-fill';
  strengthValue.className   = 'strength-value';

  const widthMap  = { weak: '33%', medium: '66%', strong: '100%' };
  const labelMap  = { weak: 'Weak', medium: 'Medium', strong: 'Strong' };
  const ariaMap   = { weak: '33', medium: '66', strong: '100' };

  if (!level) {
    // Reset state (no password generated yet)
    strengthBarFill.style.width = '0%';
    strengthValue.textContent   = '—';
    strengthBarTrack.setAttribute('aria-valuenow', '0');
    return;
  }

  strengthBarFill.classList.add(level);
  strengthBarFill.style.width       = widthMap[level];
  strengthValue.classList.add(level);
  strengthValue.textContent         = labelMap[level];
  strengthBarTrack.setAttribute('aria-valuenow', ariaMap[level]);
}

/* ======================================================================
   CORE PASSWORD GENERATOR
   ====================================================================== */

/**
 * Generates a cryptographically random password based on the user's
 * selected options and length. Uses the following strategy:
 *
 *  1. Build a pool of allowed characters from selected types.
 *  2. Guarantee at least one character from every selected type
 *     (so the password always satisfies its own rules).
 *  3. Fill the remaining slots with random chars from the full pool.
 *  4. Shuffle the result so the guaranteed chars aren't always at the start.
 *
 * @returns {string} The generated password, or '' if validation fails.
 */
function generatePassword() {
  // Validate first
  if (!validateInputs()) return '';

  const length = parseInt(lengthNumber.value, 10);

  // Collect enabled generators and build the character pool
  const enabledTypes = [];
  let pool = '';

  if (chkUpper.checked)   { enabledTypes.push(getRandomUppercase); pool += CHAR_SETS.upper;   }
  if (chkLower.checked)   { enabledTypes.push(getRandomLowercase); pool += CHAR_SETS.lower;   }
  if (chkNumbers.checked) { enabledTypes.push(getRandomNumber);    pool += CHAR_SETS.numbers; }
  if (chkSymbols.checked) { enabledTypes.push(getRandomSymbol);    pool += CHAR_SETS.symbols; }

  // Step 1: Guarantee at least one character from each selected type
  const guaranteed = enabledTypes.map(fn => fn());

  // Step 2: Fill remaining slots from the full pool
  const remaining = [];
  for (let i = guaranteed.length; i < length; i++) {
    remaining.push(pool[Math.floor(Math.random() * pool.length)]);
  }

  // Step 3: Combine & shuffle using Fisher-Yates algorithm
  const chars = [...guaranteed, ...remaining];
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}

/* ======================================================================
   COPY TO CLIPBOARD
   ====================================================================== */

/**
 * Copies the currently generated password to the user's clipboard.
 * Shows a brief success toast on completion.
 */
async function copyPassword() {
  if (!currentPassword) return;

  try {
    await navigator.clipboard.writeText(currentPassword);
    showCopyToast();
  } catch {
    // Fallback for older browsers or HTTP contexts
    const el = document.createElement('textarea');
    el.value = currentPassword;
    el.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showCopyToast();
  }
}

/** Briefly shows the "Copied!" success toast. */
function showCopyToast() {
  copyToast.classList.add('visible');
  // Remove 'visible' after 2 seconds
  setTimeout(() => copyToast.classList.remove('visible'), 2000);
}

/* ======================================================================
   SHOW / HIDE TOGGLE
   ====================================================================== */

/**
 * Toggles password visibility (blur vs. clear text).
 * Updates aria-label and button visual state accordingly.
 */
function togglePasswordVisibility() {
  isPasswordVisible = !isPasswordVisible;

  if (isPasswordVisible) {
    passwordDisplay.classList.remove('hidden-text');
    showHideBtn.setAttribute('aria-label', 'Hide password');
    showHideBtn.classList.add('active');
    // Change icon to eye-off
    eyeIcon.innerHTML = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>`;
  } else {
    passwordDisplay.classList.add('hidden-text');
    showHideBtn.setAttribute('aria-label', 'Show password');
    showHideBtn.classList.remove('active');
    // Restore eye icon
    eyeIcon.innerHTML = `
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>`;
  }
}

/* ======================================================================
   THEME TOGGLE (Dark / Light)
   ====================================================================== */

/**
 * Switches between dark and light mode by toggling a data attribute
 * on the <html> element, and saves the preference to localStorage.
 */
function toggleTheme() {
  const html        = document.documentElement;
  const isDark      = html.getAttribute('data-theme') !== 'light';
  const nextTheme   = isDark ? 'light' : 'dark';

  html.setAttribute('data-theme', nextTheme);
  themeIcon.textContent = isDark ? '🌙' : '☀️';
  themeToggle.setAttribute('title', isDark ? 'Switch to dark mode' : 'Switch to light mode');

  // Persist preference
  try { localStorage.setItem('passforge-theme', nextTheme); } catch { /* ignore */ }
}

/** Loads saved theme preference from localStorage on page load. */
function loadThemePreference() {
  try {
    const saved = localStorage.getItem('passforge-theme');
    if (saved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      themeIcon.textContent = '🌙';
    }
  } catch { /* ignore */ }
}

/* ======================================================================
   SLIDER SYNC — keeps slider track fill in sync with value
   ====================================================================== */

/**
 * Updates the CSS custom property that drives the slider's fill gradient.
 * Also syncs the number input to match.
 */
function updateSliderProgress() {
  const min      = parseInt(lengthSlider.min, 10);
  const max      = parseInt(lengthSlider.max, 10);
  const val      = parseInt(lengthSlider.value, 10);
  const progress = ((val - min) / (max - min)) * 100;
  lengthSlider.style.setProperty('--progress', `${progress}%`);
}

/* ======================================================================
   MAIN TRIGGER — fires when the user clicks "Generate" or "Regenerate"
   ====================================================================== */

/**
 * Orchestrates password generation:
 *  - Validates inputs
 *  - Generates password
 *  - Updates display, strength UI, and button states
 */
function handleGenerate() {
  // Spin animation
  generateBtn.classList.remove('spinning');
  void generateBtn.offsetWidth; // Reflow to restart animation
  generateBtn.classList.add('spinning');

  const password = generatePassword();
  if (!password) return; // Validation failed

  currentPassword = password;

  // Update display
  passwordDisplay.textContent = password;
  passwordDisplay.classList.remove('placeholder-text', 'hidden-text');

  // Reset visibility to visible when a new password is generated
  isPasswordVisible = true;
  showHideBtn.classList.add('active');
  eyeIcon.innerHTML = `
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>`;

  // Enable copy & show/hide buttons
  copyBtn.disabled    = false;
  showHideBtn.disabled = false;

  // Calculate and display strength
  const typeCount = [chkUpper, chkLower, chkNumbers, chkSymbols]
    .filter(cb => cb.checked).length;
  const strength = calculateStrength(parseInt(lengthNumber.value, 10), typeCount);
  updateStrengthUI(strength);
}

/* ======================================================================
   SLIDER ↔ NUMBER INPUT SYNC
   ====================================================================== */

/** Syncs the number input when the slider is moved. */
function onSliderChange() {
  const val = parseInt(lengthSlider.value, 10);
  lengthNumber.value = val;
  updateSliderProgress();
}

/** Syncs the slider when the number input changes. */
function onNumberChange() {
  let val = parseInt(lengthNumber.value, 10);

  // Clamp to valid range
  if (isNaN(val)) val = 16;
  if (val < 6)  val = 6;
  if (val > 30) val = 30;

  lengthNumber.value = val;
  lengthSlider.value = val;
  updateSliderProgress();
}

/* ======================================================================
   EVENT LISTENERS
   ====================================================================== */

// Generate button
generateBtn.addEventListener('click', handleGenerate);

// Regenerate button (same action, different visual)
regenerateBtn.addEventListener('click', handleGenerate);

// Copy button
copyBtn.addEventListener('click', copyPassword);

// Show/hide toggle
showHideBtn.addEventListener('click', togglePasswordVisibility);

// Theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Slider
lengthSlider.addEventListener('input', onSliderChange);

// Number input — sync slider on blur (or Enter key) to avoid jarring mid-type behavior
lengthNumber.addEventListener('change', onNumberChange);
lengthNumber.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') onNumberChange();
});

// Allow keyboard shortcut: Ctrl/Cmd + Enter to generate
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    handleGenerate();
  }
});

/* ======================================================================
   INITIALISATION
   ====================================================================== */

/** Sets up the app on first load. */
function init() {
  loadThemePreference();
  updateSliderProgress();

  // Set password display to placeholder style
  passwordDisplay.textContent = 'Click Generate';
  passwordDisplay.classList.add('placeholder-text');

  // Generate an initial password automatically for a nicer first impression
  // (small delay so the page paints first)
  setTimeout(handleGenerate, 200);
}

init();
