// freepage.js — myth/fact cards and a short quiz.
document.addEventListener('DOMContentLoaded', () => {
  // Myth vs fact cards
  document.querySelectorAll('.myth-card').forEach((card) => {
    card.addEventListener('click', () => {
      const flipped = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!flipped));
      card.querySelector('.myth-face').classList.toggle('hidden', !flipped);
      card.querySelector('.myth-face').classList.toggle('flex', flipped);
      card.querySelector('.fact-face').classList.toggle('hidden', flipped);
      card.querySelector('.fact-face').classList.toggle('flex', !flipped);
      card.classList.toggle('bg-emerald-50/60', !flipped);
      card.classList.toggle('bg-white', flipped);
    });
  });

  // Quiz
  const scoreEl = document.getElementById('quiz-score');
  const questions = [...document.querySelectorAll('.quiz-q')];

  const updateScore = () => {
    scoreEl.textContent = questions.filter((q) => q.dataset.result === 'correct').length;
  };

  questions.forEach((q) => {
    const answer = Number(q.dataset.answer);
    const options = [...q.querySelectorAll('.quiz-opt')];
    const feedback = q.querySelector('.quiz-feedback');
    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        if (q.dataset.result) return; // already answered
        const picked = Number(opt.dataset.index);
        const correct = picked === answer;
        q.dataset.result = correct ? 'correct' : 'wrong';
        options.forEach((o, i) => {
          o.disabled = true;
          o.classList.remove('hover:border-bf-blue', 'hover:bg-bf-sky/50');
          if (i === answer) o.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-800', 'font-medium');
          else if (i === picked) o.classList.add('border-red-400', 'bg-red-50', 'text-red-700');
          else o.classList.add('opacity-60');
        });
        feedback.textContent = correct ? '✅ Correct! Well done.' : '❌ Not quite — the correct answer is highlighted in green.';
        feedback.className = `quiz-feedback mt-3 text-sm font-medium ${correct ? 'text-emerald-700' : 'text-red-600'}`;
        updateScore();
      });
    });
  });

  document.getElementById('quiz-reset')?.addEventListener('click', () => {
    questions.forEach((q) => {
      delete q.dataset.result;
      q.querySelectorAll('.quiz-opt').forEach((o) => {
        o.disabled = false;
        o.className = 'quiz-opt text-left rounded-xl border border-slate-200 px-4 py-3 text-sm hover:border-bf-blue hover:bg-bf-sky/50 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-bf-blue/15 transition';
      });
      const fb = q.querySelector('.quiz-feedback');
      fb.textContent = '';
      fb.className = 'quiz-feedback hidden mt-3 text-sm font-medium';
    });
    updateScore();
  });
});
