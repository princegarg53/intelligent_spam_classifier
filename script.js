// --- Elements
const body = document.body;
const form = document.getElementById('clsForm');
const textarea = document.getElementById('message');
const counter = document.getElementById('counter');
const appShell = document.getElementById('app');
const exHam = document.getElementById('exHam');
const exSpam = document.getElementById('exSpam');
const themeToggle = document.getElementById('themeToggle');
const resultBox = document.getElementById('result');

// --- Theme (default dark, persists)
const THEME_KEY = 'isc-theme';
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'light' || savedTheme === 'dark') {
  body.classList.remove('light', 'dark');
  body.classList.add(savedTheme);
}
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  body.classList.toggle('light');
  localStorage.setItem(THEME_KEY, body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.textContent = body.classList.contains('dark') ? '🌙' : '🌞';
}

// --- Counter
function updateCounter() {
  counter.textContent = `${textarea.value.length} / 500`;
}
textarea.addEventListener('input', updateCounter);
updateCounter();

// --- Example messages
const spamExamples = [
  "Congratulations! You've won a FREE iPhone. Click to claim.",
  "Act now! Limited-time loan offer exclusively for you.",
  "You have been selected for a $10,000 prize!"
];
const hamExamples = [
  "Hi, are we still on for 6pm?",
  "This is good, thanks for sending the report.",
  "Let's catch up this weekend."
];

exSpam.addEventListener('click', () => {
  textarea.value = spamExamples[Math.floor(Math.random() * spamExamples.length)];
  updateCounter();
});
exHam.addEventListener('click', () => {
  textarea.value = hamExamples[Math.floor(Math.random() * hamExamples.length)];
  updateCounter();
});

// --- Simple client-side classifier (keyword-based)
function classify(text) {
  const s = text.toLowerCase();
  const spamWords = [
    'win','won','free','prize','claim','offer','loan','congratulations',
    'selected','cash','vacation','deal','limited','click','verify'
  ];
  return spamWords.some(w => s.includes(w)) ? 'spam' : 'ham';
}

// --- Form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = textarea.value.trim();

  // Clear previous result
  resultBox.className = 'result-box';

  if (!msg) {
    resultBox.textContent = '⚠️ Please enter a message before checking.';
    resultBox.classList.add('show', 'result-spam'); // Use red styling for warning
    return;
  }

  appShell.classList.add('is-busy');

  setTimeout(() => {
    const label = classify(msg);

    if (label === 'spam') {
      resultBox.textContent = `🚫 This message is classified as Spam.`;
      resultBox.classList.add('show', 'result-spam');
    } else {
      resultBox.textContent = `✅ This message is classified as Ham (Safe).`;
      resultBox.classList.add('show', 'result-ham');
    }

    appShell.classList.remove('is-busy');
  }, 350);
});
