const DEFAULTS = { maxHeight: 260, emoticonSize: 80 };

document.querySelectorAll('[data-i18n]').forEach((el) => {
  const msg = chrome.i18n.getMessage(el.dataset.i18n);
  if (msg) el.textContent = msg;
});

const $ = (id) => document.getElementById(id);
const saved = $('saved');
let savedTimer = null;

function save(patch) {
  chrome.storage.sync.set(patch, () => {
    saved.hidden = false;
    clearTimeout(savedTimer);
    savedTimer = setTimeout(() => (saved.hidden = true), 2500);
  });
}

// 슬라이더의 채워진 부분을 초록색으로 표시
const paint = (range) => {
  const ratio = (range.value - range.min) / (range.max - range.min);
  range.style.setProperty('--fill', `${Math.max(0, Math.min(1, ratio)) * 100}%`);
};

chrome.storage.sync.get(DEFAULTS, (s) => {
  for (const key of ['maxHeight', 'emoticonSize']) {
    const range = $(key);
    const out = $(`${key}Out`);
    range.value = s[key];
    out.textContent = `${s[key]}px`;
    paint(range);
    range.addEventListener('input', () => {
      out.textContent = `${range.value}px`;
      paint(range);
    });
    range.addEventListener('change', () => save({ [key]: Number(range.value) }));
  }
});
