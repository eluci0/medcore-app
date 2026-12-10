// src/academy/quiz.js
import { QUIZ_BANKS } from './data.js';

let currentBankId = QUIZ_BANKS[0].id;
let activeQuestions = [];
let userAnswers = {};

function cloneAndPrepare(questions, shouldShuffle = false) {
  const list = questions.map(item => ({
    q: item.q,
    explanation: item.explanation,
    options: item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer }))
  }));

  if (shouldShuffle) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    list.forEach(item => {
      for (let i = item.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [item.options[i], item.options[j]] = [item.options[j], item.options[i]];
      }
    });
  }

  return list;
}

export function initQuizEngine() {
  renderBankButtons();
  loadBank(currentBankId, false);

  document.getElementById('btn-shuffle-quiz')?.addEventListener('click', () => {
    loadBank(currentBankId, true);
  });

  document.getElementById('btn-reset-quiz')?.addEventListener('click', () => {
    loadBank(currentBankId, false);
  });
}

function renderBankButtons() {
  const selector = document.getElementById('quiz-bank-selector');
  if (!selector) return;

  const allQuestions = QUIZ_BANKS.flatMap(b => b.questions);
  const banks = [
    ...QUIZ_BANKS,
    { id: 'bank-all', title: `Simulador Completo (${allQuestions.length} reactivos)`, questions: allQuestions }
  ];

  selector.innerHTML = banks.map(b => `
    <button type="button" class="bank-pill px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 text-xs font-semibold transition"
      data-bank-id="${b.id}" aria-pressed="${String(currentBankId === b.id)}">
      ${b.title}
    </button>
  `).join('');

  selector.querySelectorAll('.bank-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      currentBankId = btn.dataset.bankId;
      renderBankButtons();
      loadBank(currentBankId, false);
    });
  });
}

function loadBank(bankId, shuffle) {
  userAnswers = {};
  const source = bankId === 'bank-all'
    ? QUIZ_BANKS.flatMap(b => b.questions)
    : (QUIZ_BANKS.find(b => b.id === bankId)?.questions || []);

  activeQuestions = cloneAndPrepare(source, shuffle);
  renderQuizQuestions();
}

function renderQuizQuestions() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  const total = activeQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = Object.entries(userAnswers).filter(
    ([qIdx, optIdx]) => activeQuestions[qIdx]?.options[optIdx]?.isCorrect
  ).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const scoreHeader = `
    <div class="mb-6 p-4 rounded-2xl bg-ivory dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
      <span class="font-semibold">Progreso: <strong>${answeredCount} / ${total}</strong> respondidas</span>
      <span class="font-mono font-bold px-3 py-1 rounded-full bg-uat-teal text-white">
        Calificación: ${pct}% (${correctCount} aciertos)
      </span>
    </div>
  `;

  const questionsHtml = activeQuestions.map((item, qIdx) => {
    const chosen = userAnswers[qIdx];
    const hasAnswered = chosen !== undefined;

    const optionsHtml = item.options.map((opt, optIdx) => {
      let stateClass = 'border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/60';
      if (hasAnswered) {
        if (opt.isCorrect) {
          stateClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
        } else if (chosen === optIdx && !opt.isCorrect) {
          stateClass = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
        } else {
          stateClass = 'border-slate-200 dark:border-zinc-800 opacity-60';
        }
      }

      return `
        <button type="button" data-q="${qIdx}" data-opt="${optIdx}" ${hasAnswered ? 'disabled' : ''}
          class="quiz-opt-btn w-full text-left px-4 py-3 rounded-xl border text-xs transition ${stateClass}">
          <span class="font-mono font-bold mr-2">${String.fromCharCode(65 + optIdx)}.</span>
          <span>${opt.text}</span>
        </button>
      `;
    }).join('');

    const explanationBox = hasAnswered ? `
      <div class="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300">
        <strong class="text-uat-teal">Fundamento Anatómico:</strong> ${item.explanation}
      </div>
    ` : '';

    return `
      <article class="py-5 border-b border-slate-100 dark:border-zinc-800 last:border-b-0 space-y-3">
        <p class="text-sm font-bold leading-snug">
          <span class="font-mono text-uat-teal mr-1.5">${qIdx + 1}.</span>${item.q}
        </p>
        <div class="grid sm:grid-cols-2 gap-2.5">${optionsHtml}</div>
        ${explanationBox}
      </article>
    `;
  }).join('');

  container.innerHTML = scoreHeader + questionsHtml;

  container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.q);
      const optIdx = Number(btn.dataset.opt);
      if (userAnswers[qIdx] === undefined) {
        userAnswers[qIdx] = optIdx;
        renderQuizQuestions();
      }
    });
  });
}