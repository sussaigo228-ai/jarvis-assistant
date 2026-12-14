
const chat = document.querySelector('#chat');
const form = document.querySelector('#composer');
const promptBox = document.querySelector('#prompt');
const fileInput = document.querySelector('#file');
const fileInfo = document.querySelector('#fileinfo');
const clearButton = document.querySelector('#clear');

// Історія повідомлень у поточній вкладці
let conversation = [];

function addMessage(who, text) {
  const el = document.createElement('article');
  el.className = 'message ' + (who === 'Ти' ? 'user' : 'assistant');

  const name = document.createElement('b');
  name.textContent = who.toUpperCase();

  const p = document.createElement('p');
  p.textContent = text;

  el.append(name, p);
  chat.append(el);
  chat.scrollTop = chat.scrollHeight;
}

function remember(role, text) {
  conversation.push({ role, content: text });

  // Зберігаємо останні 30 повідомлень
  if (conversation.length > 30) {
    conversation = conversation.slice(-30);
  }
}

// Тимчасова локальна відповідь.
// Пізніше підключимо справжню AI-модель через сервер.
function localAnalysis(text) {
  const t = text.trim();

  if (!t) {
    return 'Напиши, що саме потрібно зробити.';
  }

  const lower = t.toLowerCase();

  if (lower.includes('привіт')) {
    return 'Вітаю! Я J.A.R.V.I.S. Поки працюю в тестовому режимі. Чим можу допомогти?';
  }

  if (lower.includes('як тебе звати')) {
    return 'Мене звати J.A.R.V.I.S. Я твій цифровий помічник.';
  }

  if (lower.includes('що ти вмієш')) {
    return 'Зараз я можу вести історію діалогу в межах вкладки. Наступний етап — підключення справжньої AI-моделі.';
  }

  if (lower.includes('пам’ятаєш') || lower.includes('памятаєш')) {
    const count = conversation.filter(m => m.role === 'user').length;
    return `Так, у поточній розмові я маю контекст попередніх ${count} повідомлень.`;
  }

  return 'Я отримав твоє повідомлення і зберіг його в контексті розмови. Але справжня AI-модель ще не підключена, тому поки не можу повноцінно аналізувати його зміст.';
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const text = promptBox.value.trim();
  if (!text) return;

  addMessage('Ти', text);
  remember('user', text);

  promptBox.value = '';
  promptBox.focus();

  setTimeout(() => {
    const answer = localAnalysis(text);

    addMessage('J.A.R.V.I.S.', answer);
    remember('assistant', answer);
  }, 300);
});

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  fileInfo.textContent =
    `Додано файл: ${file.name} (${Math.round(file.size / 1024)} КБ). Аналіз файлів буде додано пізніше.`;
});

clearButton.addEventListener('click', () => {
  conversation = [];
  chat.replaceChildren();

  addMessage(
    'J.A.R.V.I.S.',
    'Історію чату очищено. Готовий до нової розмови.'
  );

  fileInfo.textContent = '';
  fileInput.value = '';
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(error => console.log('Service Worker:', error));
  });
}
