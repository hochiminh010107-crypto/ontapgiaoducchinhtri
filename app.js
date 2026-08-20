// ============================================================
// ÔN THI PHÁP LUẬT — logic ứng dụng
// Trộn ngẫu nhiên 40 câu / mỗi lượt, trộn thứ tự đáp án,
// chấm điểm, cho phép làm lại nhiều lần, lưu lịch sử vào máy.
// ============================================================

const QUESTIONS_PER_ATTEMPT = 40;
const STORAGE_KEY = "onthi_gdct_history_v1";

const root = document.getElementById("app");
let state = null; // current attempt state

// ---------- utilities ----------

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveAttemptToHistory(entry) {
  const hist = loadHistory();
  hist.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(hist.slice(0, 50)));
}

function formatDate(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ---------- building a new attempt ----------

function buildAttempt() {
  const pool = shuffle(QUESTIONS);
  const picked = pool.slice(0, Math.min(QUESTIONS_PER_ATTEMPT, pool.length));

  const questions = picked.map((orig) => {
    // pair options with a flag for correctness, then shuffle
    const paired = orig.options.map((text, i) => ({
      text,
      isCorrect: i === orig.correct,
    }));
    const shuffledOptions = shuffle(paired);
    return {
      q: orig.q,
      options: shuffledOptions,
      selected: null, // index into options[] once answered
    };
  });

  return {
    questions,
    current: 0,
    startedAt: Date.now(),
    submitted: false,
  };
}

// ---------- rendering: start screen ----------

function renderStart() {
  const hist = loadHistory();
  const attempts = hist.length;
  const best = attempts ? Math.max(...hist.map((h) => h.score)) : null;
  const avg = attempts
    ? Math.round((hist.reduce((s, h) => s + h.score, 0) / attempts) * 10) / 10
    : null;

  root.innerHTML = `
    <div class="masthead">
      <div class="brand">Ôn thi Giáo dục Chính trị<small>Ngân hàng ${QUESTIONS.length} câu · Bộ đề ngẫu nhiên</small></div>
      <div class="meta">${new Date().toLocaleDateString("vi-VN")}</div>
    </div>

    <div class="paper">
      <h1 class="hero-title">Đề thi thử ngẫu nhiên</h1>
      <p class="hero-sub">Mỗi lượt làm bài sẽ rút ngẫu nhiên ${QUESTIONS_PER_ATTEMPT} câu trong ngân hàng ${QUESTIONS.length} câu, đồng thời trộn thứ tự đáp án. Có thể làm lại không giới hạn số lần, mỗi lần một đề khác nhau.</p>

      <div class="ticket-stats">
        <div><span class="num">${QUESTIONS.length}</span><span class="lbl">Câu trong ngân hàng</span></div>
        <div><span class="num">${QUESTIONS_PER_ATTEMPT}</span><span class="lbl">Câu mỗi đề</span></div>
        <div><span class="num">${attempts}</span><span class="lbl">Lượt đã làm</span></div>
      </div>

      <button class="btn btn-stamp btn-block" id="start-btn">Bắt đầu làm bài →</button>

      <hr class="rule" />

      <div class="history-title">Lịch sử làm bài ${attempts ? `· điểm cao nhất ${best}/${QUESTIONS_PER_ATTEMPT} · trung bình ${avg}` : ""}</div>
      ${
        attempts === 0
          ? `<div class="history-empty">Chưa có lượt làm bài nào trên máy này.</div>`
          : hist
              .slice(0, 8)
              .map((h, i) => {
                const pct = Math.round((h.score / h.total) * 100);
                const cls = pct >= 70 ? "pass" : "fail";
                return `<div class="history-row">
                  <span class="idx">${String(i + 1).padStart(2, "0")}</span>
                  <span class="date">${formatDate(h.ts)}</span>
                  <span class="score ${cls}">${h.score}/${h.total} · ${pct}%</span>
                </div>`;
              })
              .join("")
      }
    </div>

    <div class="footer-note">Dữ liệu lịch sử được lưu cục bộ trên trình duyệt này (localStorage) — không gửi đi đâu cả.</div>
  `;

  document.getElementById("start-btn").addEventListener("click", () => {
    state = buildAttempt();
    renderQuiz();
    window.scrollTo({ top: 0 });
  });
}

// ---------- rendering: quiz screen ----------

function renderQuiz() {
  const total = state.questions.length;
  const answeredCount = state.questions.filter((q) => q.selected !== null).length;
  const cur = state.questions[state.current];

  const dots = state.questions
    .map((q, i) => {
      let cls = "dot";
      if (i === state.current) cls += " current";
      else if (q.selected !== null) cls += " answered";
      return `<button class="${cls}" data-goto="${i}">${i + 1}</button>`;
    })
    .join("");

  root.innerHTML = `
    <div class="masthead">
      <div class="brand">Ôn thi Giáo dục Chính trị<small>Đề ngẫu nhiên đang làm</small></div>
      <div class="meta">Đã trả lời<br/><strong style="font-size:14px;color:var(--ink)">${answeredCount}/${total}</strong></div>
    </div>

    <div class="progress-ledger">
      <div class="progress-head">
        <span class="label">Bảng câu hỏi</span>
        <span class="count">${answeredCount}/${total}</span>
      </div>
      <div class="dots">${dots}</div>
    </div>

    <div class="paper q-card">
      <div class="q-number"><span class="badge">Câu ${state.current + 1} / ${total}</span></div>
      <p class="q-text">${cur.q}</p>
      <div class="options">
        ${cur.options
          .map((opt, i) => {
            const letter = "ABCD"[i];
            const sel = cur.selected === i ? "selected" : "";
            return `<button class="option ${sel}" data-answer="${i}">
              <span class="letter">${letter}</span><span>${opt.text}</span>
            </button>`;
          })
          .join("")}
      </div>
    </div>

    <div class="footer-nav">
      <div class="btn-row" style="justify-content:space-between">
        <button class="btn btn-ghost" id="prev-btn" ${state.current === 0 ? "disabled" : ""}>← Câu trước</button>
        ${
          state.current < total - 1
            ? `<button class="btn btn-ghost" id="next-btn">Câu sau →</button>`
            : `<button class="btn btn-stamp" id="submit-btn">Nộp bài</button>`
        }
      </div>
    </div>
  `;

  root.querySelectorAll("[data-answer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cur.selected = parseInt(btn.getAttribute("data-answer"), 10);
      renderQuiz();
    });
  });

  root.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.current = parseInt(btn.getAttribute("data-goto"), 10);
      renderQuiz();
      window.scrollTo({ top: 0 });
    });
  });

  const prevBtn = document.getElementById("prev-btn");
  if (prevBtn)
    prevBtn.addEventListener("click", () => {
      state.current = Math.max(0, state.current - 1);
      renderQuiz();
      window.scrollTo({ top: 0 });
    });

  const nextBtn = document.getElementById("next-btn");
  if (nextBtn)
    nextBtn.addEventListener("click", () => {
      state.current = Math.min(total - 1, state.current + 1);
      renderQuiz();
      window.scrollTo({ top: 0 });
    });

  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn)
    submitBtn.addEventListener("click", () => {
      const unanswered = total - answeredCount;
      if (unanswered > 0) {
        const ok = confirm(
          `Bạn còn ${unanswered} câu chưa trả lời. Vẫn muốn nộp bài?`
        );
        if (!ok) return;
      }
      submitAttempt();
    });
}

// ---------- submit & results ----------

function submitAttempt() {
  state.submitted = true;
  const total = state.questions.length;
  const score = state.questions.filter(
    (q) => q.selected !== null && q.options[q.selected].isCorrect
  ).length;

  saveAttemptToHistory({
    ts: Date.now(),
    score,
    total,
  });

  renderResult(score, total, "all");
}

function renderResult(score, total, filter) {
  const pct = Math.round((score / total) * 100);
  const pass = pct >= 70;

  let items = state.questions.map((q, i) => ({ ...q, idx: i }));
  if (filter === "wrong") {
    items = items.filter(
      (q) => q.selected === null || !q.options[q.selected].isCorrect
    );
  }

  root.innerHTML = `
    <svg width="0" height="0" style="position:absolute">
      <filter id="inkTexture">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise"/>
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" result="fade"/>
        <feComposite in="SourceGraphic" in2="fade" operator="out"/>
      </filter>
    </svg>

    <div class="masthead">
      <div class="brand">Ôn thi Giáo dục Chính trị<small>Kết quả bài làm</small></div>
      <div class="meta">${formatDate(Date.now())}</div>
    </div>

    <div class="paper">
      <div class="result-head">
        <div class="stamp ${pass ? "" : "fail"}">
          <span class="pct">${pct}%</span>
          <span class="frac">${score}/${total} câu đúng</span>
          <span class="verdict">${pass ? "Đạt" : "Chưa đạt"}</span>
        </div>
        <h2 class="result-title">${pass ? "Làm tốt lắm!" : "Cần ôn thêm một chút"}</h2>
        <p class="result-sub">${
          pass
            ? "Bạn đã vượt mốc 70% — tiếp tục làm thêm vài đề khác để chắc kiến thức."
            : "Xem lại các câu sai bên dưới, sau đó thử làm một đề mới."
        }</p>
      </div>

      <div class="btn-row">
        <button class="btn btn-stamp" id="retry-btn">Làm lại — đề mới ↻</button>
        <button class="btn btn-ghost" id="home-btn">Về trang chủ</button>
      </div>

      <hr class="rule" />

      <div class="review-filter">
        <button class="chip ${filter === "all" ? "active" : ""}" data-filter="all">Tất cả (${total})</button>
        <button class="chip ${filter === "wrong" ? "active" : ""}" data-filter="wrong">Chỉ câu sai (${
    total - score
  })</button>
      </div>

      <div class="review-list">
        ${items
          .map((q) => {
            const correctIdx = q.options.findIndex((o) => o.isCorrect);
            const isOk = q.selected !== null && q.options[q.selected].isCorrect;
            return `<div class="review-item">
              <div class="r-head">
                <span class="r-mark ${isOk ? "ok" : "bad"}">${isOk ? "✓ ĐÚNG" : "✗ SAI"}</span>
              </div>
              <p class="r-q">Câu ${q.idx + 1}. ${q.q}</p>
              <div class="options">
                ${q.options
                  .map((opt, i) => {
                    let cls = "option";
                    if (i === correctIdx) cls += " correct-answer";
                    else if (i === q.selected) cls += " wrong-answer";
                    return `<div class="${cls}">
                      <span class="letter">${"ABCD"[i]}</span><span>${opt.text}</span>
                    </div>`;
                  })
                  .join("")}
              </div>
            </div>`;
          })
          .join("")}
      </div>
    </div>

    <div class="footer-note">Điểm và lịch sử được lưu trên trình duyệt này. Mỗi lần bấm "Làm lại" sẽ ra một đề 40 câu hoàn toàn khác.</div>
  `;

  document.getElementById("retry-btn").addEventListener("click", () => {
    state = buildAttempt();
    renderQuiz();
    window.scrollTo({ top: 0 });
  });
  document.getElementById("home-btn").addEventListener("click", () => {
    state = null;
    renderStart();
    window.scrollTo({ top: 0 });
  });
  root.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderResult(score, total, btn.getAttribute("data-filter"));
      window.scrollTo({ top: 0 });
    });
  });
}

// ---------- boot ----------

renderStart();
