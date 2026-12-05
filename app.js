/*
 * QuizNest — Online Quiz Portal
 * Front-end prototype for the PBL Web Development capstone.
 * Data is stored in the current browser using localStorage/sessionStorage.
 */

const STORAGE = {
  users: 'quiznest_users_v1',
  attempts: 'quiznest_attempts_v1',
  questionBank: 'quiznest_question_bank_v1',
  currentUser: 'quiznest_current_user_v1'
};

const app = document.getElementById('app');
const toastRoot = document.getElementById('toast-root');
let questionBank = {};
let currentUser = null;
let currentView = 'welcome';
let currentQuiz = null;
let currentResult = null;
let timerInterval = null;
let editingQuestionId = null;
let mobileNavOpen = false;

const icon = (name, size = 20) => {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v15M8 7h8M8 11h7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 11v5m4-5v5"/>',
    edit: '<path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13-1.2 8 5-3 5 3-1.2-8"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bookOpen: '<path d="M12 7v14M3 18V5a2 2 0 0 1 2-2h4a3 3 0 0 1 3 3 3 3 0 0 1 3-3h4a2 2 0 0 1 2 2v13h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clockSmall: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    alert: '<path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4m0 4h.01"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
};

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE.users) || '[]'); }
  catch { return []; }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE.users, JSON.stringify(users));
}

function getAttempts() {
  try { return JSON.parse(localStorage.getItem(STORAGE.attempts) || '[]'); }
  catch { return []; }
}

function saveAttempts(attempts) {
  localStorage.setItem(STORAGE.attempts, JSON.stringify(attempts));
}

function saveQuestionBank() {
  localStorage.setItem(STORAGE.questionBank, JSON.stringify(questionBank));
}

function makeId() {
  return window.crypto && crypto.randomUUID ? crypto.randomUUID() : `q-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function initials(name = 'Learner') {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds);
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

function topicEntries() {
  return Object.entries(questionBank).filter(([, topic]) => topic && Array.isArray(topic.questions));
}

function topicCount() {
  return topicEntries().length;
}

function attemptsForCurrentUser() {
  if (!currentUser) return [];
  return getAttempts().filter(attempt => attempt.email === currentUser.email).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function notify(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${type === 'error' ? icon('alert', 18) : icon('checkCircle', 18)}<span>${escapeHtml(message)}</span>`;
  toastRoot.appendChild(toast);
  window.setTimeout(() => {
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 250);
  }, 3200);
}

function setView(view) {
  if (currentView === 'quiz' && view !== 'quiz' && currentQuiz && !currentQuiz.finished) {
    if (!window.confirm('Leave this quiz? Your current attempt will not be saved.')) return;
    currentQuiz = null;
  }
  if (view === 'teacher' && currentUser?.role !== 'teacher') {
    notify('Teacher access is available to teacher accounts only.', 'error');
    return;
  }
  if (timerInterval && view !== 'quiz') stopTimer();
  currentView = view;
  mobileNavOpen = false;
  render();
}

function logout() {
  if (currentView === 'quiz' && currentQuiz && !currentQuiz.finished && !window.confirm('Sign out and discard this quiz attempt?')) return;
  stopTimer();
  sessionStorage.removeItem(STORAGE.currentUser);
  currentUser = null;
  currentQuiz = null;
  currentResult = null;
  currentView = 'welcome';
  render();
  notify('You have signed out.');
}

function render() {
  if (!currentUser) {
    app.innerHTML = currentView === 'login' ? renderAuth('login') : currentView === 'register' ? renderAuth('register') : renderWelcome();
    return;
  }
  app.innerHTML = `
    <div class="workspace">
      ${renderSidebar()}
      <div class="main-column">
        <header class="topbar">
          <button class="icon-button mobile-menu-button" data-action="toggle-menu" aria-label="Toggle navigation">${icon(mobileNavOpen ? 'close' : 'menu', 21)}</button>
          <div class="breadcrumb"><span>Workspace</span><span class="crumb-slash">/</span><strong>${escapeHtml(viewTitle(currentView))}</strong></div>
          <div class="topbar-right"><span class="topbar-date">${new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date())}</span><div class="topbar-avatar" title="${escapeHtml(currentUser.name)}">${escapeHtml(initials(currentUser.name))}</div></div>
        </header>
        <main id="page-content" class="page-content">${renderCurrentView()}</main>
      </div>
    </div>`;
}

function viewTitle(view) {
  return ({ dashboard: 'Overview', quizzes: 'Explore quizzes', quiz: 'Quiz in progress', result: 'Quiz result', history: 'My history', teacher: 'Teacher studio' })[view] || 'Overview';
}

function renderSidebar() {
  const isTeacher = currentUser.role === 'teacher';
  const nav = [
    { id: 'dashboard', label: 'Overview', icon: 'grid' },
    { id: 'quizzes', label: 'Explore quizzes', icon: 'book' },
    { id: 'history', label: 'My history', icon: 'chart' },
    ...(isTeacher ? [{ id: 'teacher', label: 'Teacher studio', icon: 'users' }] : [])
  ];
  return `<aside class="sidebar ${mobileNavOpen ? 'sidebar-open' : ''}">
    <a href="#" class="brand" data-action="go-dashboard" aria-label="QuizNest home"><span class="brand-mark">Q<span>.</span></span><span class="brand-name">quiznest<span>learn at your pace</span></span></a>
    <div class="side-label">MENU</div>
    <nav class="side-nav" aria-label="Main navigation">
      ${nav.map(item => `<button class="nav-link ${currentView === item.id ? 'active' : ''}" data-view="${item.id}">${icon(item.icon, 19)}<span>${item.label}</span>${item.id === 'teacher' ? '<span class="nav-tag">PRO</span>' : ''}</button>`).join('')}
    </nav>
    <div class="sidebar-bottom">
      <div class="side-tip"><div class="tip-icon">${icon('spark', 18)}</div><strong>Small steps add up.</strong><p>Keep practising. Every attempt brings you closer to your goal.</p></div>
      <div class="profile-row"><div class="profile-avatar">${escapeHtml(initials(currentUser.name))}</div><div class="profile-copy"><strong>${escapeHtml(currentUser.name)}</strong><span>${isTeacher ? 'Teacher account' : 'Student account'}</span></div><button class="logout-button" data-action="logout" aria-label="Sign out" title="Sign out">${icon('logout', 18)}</button></div>
    </div>
  </aside>`;
}

function renderCurrentView() {
  switch (currentView) {
    case 'quizzes': return renderQuizzes();
    case 'quiz': return renderQuiz();
    case 'result': return renderResult();
    case 'history': return renderHistory();
    case 'teacher': return renderTeacher();
    default: return renderDashboard();
  }
}

function renderWelcome() {
  return `<div class="welcome-page">
    <header class="welcome-nav"><a href="#" class="brand"><span class="brand-mark">Q<span>.</span></span><span class="brand-name">quiznest<span>learn at your pace</span></span></a><div class="welcome-nav-actions"><a href="#features" class="nav-text-link">Why QuizNest</a><button class="button button-ghost" data-action="show-login">Log in</button><button class="button button-primary" data-action="show-register">Create free account ${icon('arrow', 16)}</button></div></header>
    <main>
      <section class="welcome-hero">
        <div class="hero-copy"><div class="eyebrow"><span class="eyebrow-dot"></span> YOUR PRACTICE SPACE</div><h1>Make every minute<br/>of learning <span>count.</span></h1><p class="hero-subtitle">A calmer way to practise, test what you know, and see your progress — one quiz at a time.</p><div class="hero-actions"><button class="button button-primary button-large" data-action="show-register">Start practising for free ${icon('arrow', 17)}</button><button class="button button-outline button-large" data-action="show-login">I already have an account</button></div><div class="hero-trust"><div class="mini-avatars"><span>AK</span><span>RS</span><span>PM</span><span>+</span></div><span>Built for curious learners</span><span class="trust-divider"></span>${icon('shield', 15)}<span>No ads. Just learning.</span></div></div>
        <div class="hero-art" aria-label="Quiz preview illustration"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="floating-chip chip-top">${icon('spark', 15)} Keep growing</div><div class="quiz-preview-card"><div class="preview-top"><span class="preview-pill">PRACTICE QUIZ</span><span class="preview-dots">•••</span></div><div class="preview-progress"><span></span></div><div class="preview-count">QUESTION 04 <span>OF 10</span></div><h3>What makes a website interactive?</h3><div class="preview-option preview-option-selected"><span>A</span> JavaScript <b>${icon('check', 14)}</b></div><div class="preview-option"><span>B</span> Only HTML</div><div class="preview-option"><span>C</span> A database</div><div class="preview-option"><span>D</span> A domain name</div><div class="preview-card-footer"><span>${icon('clock', 14)} 08:42 left</span><span>1 answer selected</span></div></div><div class="floating-score"><div class="score-icon">${icon('award', 20)}</div><div><strong>8/10</strong><span>Great progress!</span></div><div class="score-spark">✦</div></div><div class="floating-note">A little practice<br/><strong>goes a long way.</strong></div></div>
      </section>
      <section id="features" class="welcome-features"><div class="section-kicker">A BETTER WAY TO REVISE</div><h2>Everything you need to<br/>learn with confidence.</h2><div class="feature-grid"><article class="feature-card"><div class="feature-icon feature-violet">${icon('clock', 21)}</div><h3>Timed practice</h3><p>Build focus with a clear countdown and a pace that keeps you moving.</p></article><article class="feature-card"><div class="feature-icon feature-mint">${icon('target', 21)}</div><h3>Instant feedback</h3><p>See your score straight away, with the right answers and explanations.</p></article><article class="feature-card"><div class="feature-icon feature-amber">${icon('chart', 21)}</div><h3>Track your progress</h3><p>Review previous attempts and see how your practice is adding up.</p></article></div></section>
      <section class="welcome-bottom-cta"><div><div class="section-kicker">READY WHEN YOU ARE</div><h2>Your next best score<br/>starts with one quiz.</h2></div><button class="button button-white button-large" data-action="show-register">Create your free account ${icon('arrow', 17)}</button></section>
    </main><footer class="welcome-footer"><span>© ${new Date().getFullYear()} QuizNest · Online Quiz Portal</span><span>Designed for learning · SDG 4 Quality Education</span></footer>
  </div>`;
}


function renderAuth(mode) {
  const isRegister = mode === 'register';
  return `<div class="auth-page">
    <aside class="auth-aside"><a href="#" class="brand" data-action="back-welcome"><span class="brand-mark">Q<span>.</span></span><span class="brand-name">quiznest<span>learn at your pace</span></span></a>
      <div class="auth-aside-copy"><div class="section-kicker">A LITTLE PRACTICE GOES A LONG WAY</div><h1>${isRegister ? 'Your learning journey starts right here.' : 'Good to see you again.'}<span>✦</span></h1><p>${isRegister ? 'Create your free account and make room for more confident learning, one question at a time.' : 'Pick up where you left off, revisit your progress and keep moving towards your learning goals.'}</p></div>
      <div class="auth-aside-quote">“The beautiful thing about learning is that nobody can take it away from you.”<strong>— B.B. King</strong></div>
    </aside>
    <main class="auth-main"><div class="auth-form-wrap"><button class="auth-back" data-action="back-welcome">${icon('chevronLeft', 16)} Back to home</button>
      <div class="section-kicker">${isRegister ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</div>
      <h2>${isRegister ? 'Create your account' : 'Sign in to QuizNest'}</h2>
      <p>${isRegister ? 'A few details and you are ready to start practising.' : 'Enter your details to continue learning.'}</p>
      <form id="${isRegister ? 'register-form' : 'login-form'}" novalidate>
        ${isRegister ? `<label class="form-field"><span>Full name</span><div class="input-wrap">${icon('user', 17)}<input type="text" name="name" placeholder="Your full name" autocomplete="name" required minlength="2"/></div></label>` : ''}
        <label class="form-field"><span>Email address</span><div class="input-wrap">${icon('mail', 17)}<input type="email" name="email" placeholder="you@example.com" autocomplete="email" required/></div></label>
        <label class="form-field"><span>Password</span><div class="input-wrap">${icon('lock', 17)}<input type="password" name="password" placeholder="${isRegister ? 'At least 8 characters' : 'Enter your password'}" autocomplete="${isRegister ? 'new-password' : 'current-password'}" required ${isRegister ? 'minlength="8"' : ''}/></div></label>
        ${isRegister ? `<label class="form-field"><span>Confirm password</span><div class="input-wrap">${icon('lock', 17)}<input type="password" name="confirmPassword" placeholder="Enter your password again" autocomplete="new-password" required/></div></label>
          <div class="form-field"><span>Account type</span><div class="role-select"><label class="role-option"><input type="radio" name="role" value="student" checked/> ${icon('user', 16)} Student</label><label class="role-option"><input type="radio" name="role" value="teacher"/> ${icon('bookOpen', 16)} Teacher</label></div></div>` : ''}
        <button class="button button-primary auth-submit" type="submit">${isRegister ? 'Create account' : 'Sign in'} ${icon('arrow', 16)}</button>
      </form>
      <p class="auth-switch">${isRegister ? 'Already have an account?' : 'New to QuizNest?'} <button data-action="${isRegister ? 'show-login' : 'show-register'}">${isRegister ? 'Sign in' : 'Create an account'}</button></p>
      <div class="auth-disclaimer">${icon('shield', 15)} <span>This PBL prototype stores demo account information in your browser only. Please do not use a real or reused password.</span></div>
    </div></main>
  </div>`;
}

function renderDashboard() {
  const attempts = attemptsForCurrentUser();
  const total = attempts.length;
  const average = total ? Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / total) : 0;
  const best = total ? Math.max(...attempts.map(item => item.percentage)) : 0;
  const firstName = currentUser.name.trim().split(/\s+/)[0];
  const topics = topicEntries();
  return `<section class="page-heading"><div><div class="section-kicker">YOUR LEARNING SPACE</div><h1>Good ${greeting()}, ${escapeHtml(firstName)} <span class="wave">✦</span></h1><p>Ready to make today a little more productive?</p></div><button class="button button-primary" data-view="quizzes">Find a quiz ${icon('arrow', 16)}</button></section>
    <section class="dashboard-banner"><div class="banner-pattern"></div><div class="banner-content"><div class="banner-label">A FRESH START, EVERY DAY</div><h2>Progress is built one<br/>question at a time.</h2><p>Pick a topic, set your focus, and discover what you know.</p><button class="button button-white" data-view="quizzes">Explore topics ${icon('arrow', 16)}</button></div><div class="banner-art"><div class="banner-circle circle-back"></div><div class="banner-circle circle-front"></div><div class="banner-check">${icon('check', 30)}</div><div class="banner-star star-a">✦</div><div class="banner-star star-b">✧</div><div class="banner-number">01<span> / KEEP GOING</span></div></div></section>
    <section class="stats-grid"><article class="stat-card"><div class="stat-top"><span class="stat-label">QUIZZES COMPLETED</span><span class="stat-icon stat-icon-violet">${icon('book', 18)}</span></div><div class="stat-value">${total}<span class="stat-unit"> attempts</span></div><div class="stat-foot">Your learning journey so far</div></article><article class="stat-card"><div class="stat-top"><span class="stat-label">AVERAGE SCORE</span><span class="stat-icon stat-icon-mint">${icon('chart', 18)}</span></div><div class="stat-value">${average}<span class="stat-unit">%</span></div><div class="stat-foot">Across all your attempts</div></article><article class="stat-card"><div class="stat-top"><span class="stat-label">PERSONAL BEST</span><span class="stat-icon stat-icon-amber">${icon('award', 18)}</span></div><div class="stat-value">${best}<span class="stat-unit">%</span></div><div class="stat-foot">${best >= 90 ? 'Excellent work — keep it up!' : 'Your next goal is waiting'}</div></article></section>
    <section class="content-section"><div class="section-heading-row"><div><div class="section-kicker">PICK UP A NEW SKILL</div><h2>Explore a topic</h2></div><button class="text-button" data-view="quizzes">View all topics ${icon('arrow', 15)}</button></div><div class="topic-grid">${topics.slice(0, 4).map(([key, topic]) => topicCard(key, topic)).join('')}</div></section>
    <section class="content-section recent-section"><div class="section-heading-row"><div><div class="section-kicker">YOUR RECENT ACTIVITY</div><h2>Latest attempts</h2></div><button class="text-button" data-view="history">View history ${icon('arrow', 15)}</button></div>${total ? renderRecentTable(attempts.slice(0, 3)) : `<div class="empty-state compact-empty"><div class="empty-illustration">${icon('bookOpen', 28)}</div><h3>Your story starts here</h3><p>Complete your first quiz and your attempts will appear here.</p><button class="button button-soft" data-view="quizzes">Browse quizzes ${icon('arrow', 15)}</button></div>`}</section>`;
}

function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
}

function topicCard(key, topic) {
  const count = topic.questions.length;
  return `<article class="topic-card"><div class="topic-card-top"><span class="topic-icon topic-${escapeHtml(topic.color || 'violet')}">${escapeHtml(topic.icon || 'Q')}</span><span class="topic-duration">${icon('clock', 13)} ${Number(topic.durationMinutes) || 10} min</span></div><h3>${escapeHtml(topic.title)}</h3><p>${escapeHtml(topic.description || 'Choose this topic to practise your knowledge.')}</p><div class="topic-card-bottom"><span>${count} questions</span><button class="round-arrow" data-action="start-quiz" data-topic="${escapeHtml(key)}" aria-label="Start ${escapeHtml(topic.title)} quiz">${icon('arrow', 17)}</button></div></article>`;
}

function renderQuizzes() {
  const topics = topicEntries();
  return `<section class="page-heading"><div><div class="section-kicker">FIND YOUR NEXT CHALLENGE</div><h1>Explore quizzes</h1><p>Choose a subject and turn a few spare minutes into progress.</p></div><div class="heading-side-note">${icon('spark', 17)} <span>Learn at your own pace</span></div></section>
    <div class="quiz-intro-strip"><div class="intro-strip-icon">${icon('target', 22)}</div><div><strong>Make practice count</strong><span>Each quiz is timed and gives you an instant score with answer explanations.</span></div><div class="intro-strip-meta"><strong>${topics.length}</strong><span>TOPICS</span></div></div>
    <div class="section-heading-row listing-heading"><div><div class="section-kicker">AVAILABLE TOPICS</div><h2>Choose where to begin</h2></div></div>
    ${topics.length ? `<div class="topic-grid topic-grid-large">${topics.map(([key, topic]) => topicCard(key, topic)).join('')}</div>` : `<div class="empty-state"><h3>No topics available yet</h3><p>Please ask your teacher to add a topic.</p></div>`}`;
}

function renderQuiz() {
  if (!currentQuiz) return `<div class="empty-state"><h3>No quiz is open</h3><button class="button button-primary" data-view="quizzes">Choose a quiz</button></div>`;
  const q = currentQuiz.questions[currentQuiz.index];
  const selected = currentQuiz.answers[currentQuiz.index];
  const total = currentQuiz.questions.length;
  const percent = ((currentQuiz.index + 1) / total) * 100;
  const remaining = Math.max(0, Math.ceil((currentQuiz.deadline - Date.now()) / 1000));
  return `<section class="quiz-workspace"><div class="quiz-topline"><button class="back-link" data-action="leave-quiz">${icon('chevronLeft', 17)} Exit quiz</button><div class="quiz-topic-label"><span class="live-dot"></span>${escapeHtml(questionBank[currentQuiz.topicKey].title)} <span class="dot-separator">·</span> Practice session</div><div id="quiz-timer" class="quiz-timer ${remaining <= 60 ? 'timer-warning' : ''}" role="timer" aria-live="off">${icon('clock', 17)}<span id="timer-value">${formatTime(remaining)}</span></div></div>
    <div class="quiz-progress-row"><span>QUESTION <strong>${String(currentQuiz.index + 1).padStart(2, '0')}</strong> <span class="muted">OF ${String(total).padStart(2, '0')}</span></span><span>${Object.values(currentQuiz.answers).filter(value => value !== null && value !== undefined).length} of ${total} answered</span></div><div class="quiz-progress-track"><span style="width:${percent}%"></span></div>
    <article class="question-panel"><div class="question-overline">TAKE YOUR TIME. YOU'VE GOT THIS.</div><h1>${escapeHtml(q.question)}</h1><p class="question-instruction">Select one answer from the options below.</p><div class="answer-list" role="group" aria-label="Answer options">${q.options.map((option, index) => `<button class="answer-option ${selected === index ? 'selected' : ''}" data-action="select-option" data-index="${index}" aria-pressed="${selected === index}"><span class="answer-letter">${String.fromCharCode(65 + index)}</span><span class="answer-text">${escapeHtml(option)}</span><span class="answer-check">${selected === index ? icon('check', 17) : ''}</span></button>`).join('')}</div>
    <div class="question-panel-footer"><span class="keyboard-hint">${icon('shield', 15)} Your answer is saved as you go</span><div class="quiz-controls"><button class="button button-outline" data-action="previous-question" ${currentQuiz.index === 0 ? 'disabled' : ''}>${icon('chevronLeft', 16)} Previous</button>${currentQuiz.index < total - 1 ? `<button class="button button-primary" data-action="next-question">Next question ${icon('arrow', 16)}</button>` : `<button class="button button-primary" data-action="submit-quiz">Submit quiz ${icon('check', 16)}</button>`}</div></div></article>
    <div class="quiz-bottom-note">${icon('info', 15)} You can go back and change your answers before submitting.</div></section>`;
}

function renderResult() {
  if (!currentResult) return `<div class="empty-state"><h3>No result to show</h3><button class="button button-primary" data-view="quizzes">Take a quiz</button></div>`;
  const result = currentResult;
  const feedback = feedbackFor(result.percentage);
  const circumference = 2 * Math.PI * 48;
  const dash = circumference * (result.percentage / 100);
  return `<section class="result-page"><div class="result-heading"><div class="section-kicker">SESSION COMPLETE</div><h1>Look how far you've come.</h1><p>Your ${escapeHtml(result.topicTitle)} practice results are ready. Take a moment to review what you learned.</p></div>
    <div class="result-summary-card"><div class="result-score-side"><div class="score-ring"><svg viewBox="0 0 120 120" aria-label="${result.percentage}% score"><circle class="ring-track" cx="60" cy="60" r="48"/><circle class="ring-progress" cx="60" cy="60" r="48" stroke-dasharray="${dash} ${circumference}"/></svg><div class="ring-label"><strong>${result.percentage}%</strong><span>YOUR SCORE</span></div></div><div class="result-score-copy"><span class="result-feedback-pill ${feedback.className}">${icon('spark', 14)} ${feedback.title}</span><h2>${feedback.message}</h2><p>${result.score} correct answers out of ${result.total} questions.</p></div></div><div class="result-metrics"><div><span>CORRECT</span><strong class="metric-correct">${result.score}<small>/${result.total}</small></strong></div><div><span>INCORRECT</span><strong class="metric-wrong">${result.total - result.score}<small>/${result.total}</small></strong></div><div><span>TIME USED</span><strong>${formatTime(result.timeUsed)}</strong></div></div></div>
    <div class="result-actions"><button class="button button-primary" data-action="retake-quiz">Try this quiz again ${icon('arrow', 16)}</button><button class="button button-outline" data-view="quizzes">Explore other topics</button><button class="text-button" data-view="history">View all attempts ${icon('arrow', 15)}</button></div>
    <div class="section-heading-row review-heading"><div><div class="section-kicker">LEARN FROM EVERY ANSWER</div><h2>Answer review</h2><p>Check the correct answer and revisit anything you missed.</p></div><span class="review-count">${result.review.length} questions</span></div>
    <div class="review-list">${result.review.map((item, index) => `<article class="review-card ${item.isCorrect ? 'review-correct' : 'review-incorrect'}"><div class="review-card-top"><span class="review-number">QUESTION ${String(index + 1).padStart(2, '0')}</span><span class="review-status">${item.isCorrect ? icon('checkCircle', 16) + ' Correct' : icon('alert', 16) + ' Review this'}</span></div><h3>${escapeHtml(item.question)}</h3><div class="review-answer-grid"><div class="review-answer ${item.isCorrect ? 'answer-good' : 'answer-bad'}"><span>YOUR ANSWER</span><strong>${item.userAnswer === null ? 'Not answered' : escapeHtml(item.options[item.userAnswer])}</strong></div><div class="review-answer answer-good"><span>CORRECT ANSWER</span><strong>${escapeHtml(item.options[item.correctIndex])}</strong></div></div>${item.explanation ? `<p class="answer-explanation"><span>${icon('spark', 14)}</span>${escapeHtml(item.explanation)}</p>` : ''}</article>`).join('')}</div></section>`;
}

function feedbackFor(percentage) {
  if (percentage >= 90) return { title: 'Excellent work', message: 'You really know your stuff.', className: 'feedback-excellent' };
  if (percentage >= 70) return { title: 'Good work', message: 'A strong effort. Revise a few topics.', className: 'feedback-good' };
  if (percentage >= 40) return { title: 'Fair attempt', message: 'You are getting there. Practise a little more.', className: 'feedback-fair' };
  return { title: 'Keep practising', message: 'Review the answers and give it another go.', className: 'feedback-practise' };
}

function renderRecentTable(items) {
  return `<div class="table-card"><div class="table-scroll"><table><thead><tr><th>QUIZ TOPIC</th><th>DATE</th><th>SCORE</th><th>RESULT</th></tr></thead><tbody>${items.map(item => `<tr><td><div class="table-topic"><span class="table-topic-dot"></span><strong>${escapeHtml(item.topicTitle)}</strong></div></td><td>${formatDate(item.date)}</td><td><strong>${item.score}/${item.total}</strong></td><td><span class="score-chip ${item.percentage >= 70 ? 'score-chip-good' : 'score-chip-low'}">${item.percentage}%</span></td></tr>`).join('')}</tbody></table></div></div>`;
}

function renderHistory() {
  const attempts = attemptsForCurrentUser();
  const total = attempts.length;
  const average = total ? Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / total) : 0;
  return `<section class="page-heading"><div><div class="section-kicker">YOUR LEARNING JOURNEY</div><h1>My history</h1><p>Every attempt is a step forward. Look back and see your progress.</p></div><button class="button button-primary" data-view="quizzes">Take a new quiz ${icon('arrow', 16)}</button></section>
    <div class="history-overview"><div class="history-overview-item"><span>TOTAL ATTEMPTS</span><strong>${total}</strong></div><div class="history-overview-item"><span>AVERAGE SCORE</span><strong>${average}%</strong></div><div class="history-overview-item"><span>TOPICS AVAILABLE</span><strong>${topicCount()}</strong></div></div>
    <div class="section-heading-row history-table-heading"><div><div class="section-kicker">YOUR ACTIVITY</div><h2>All quiz attempts</h2></div></div>
    ${total ? `<div class="table-card history-table-card"><div class="table-scroll"><table><thead><tr><th>QUIZ TOPIC</th><th>DATE COMPLETED</th><th>MARKS</th><th>PERCENTAGE</th><th>FEEDBACK</th></tr></thead><tbody>${attempts.map(item => `<tr><td><div class="table-topic"><span class="table-topic-dot"></span><strong>${escapeHtml(item.topicTitle)}</strong></div></td><td>${formatDate(item.date)}</td><td><strong>${item.score} / ${item.total}</strong></td><td><span class="score-chip ${item.percentage >= 70 ? 'score-chip-good' : 'score-chip-low'}">${item.percentage}%</span></td><td>${escapeHtml(feedbackFor(item.percentage).title)}</td></tr>`).join('')}</tbody></table></div></div>` : `<div class="empty-state"><div class="empty-illustration">${icon('chart', 28)}</div><h3>No attempts just yet</h3><p>Once you finish a quiz, your score and date will be saved here.</p><button class="button button-primary" data-view="quizzes">Explore quizzes ${icon('arrow', 16)}</button></div>`}`;
}

function renderTeacher() {
  if (currentUser?.role !== 'teacher') return '';
  const topics = topicEntries();
  const defaultTopic = topics[0]?.[0] || '';
  const selectedKey = document.getElementById('teacher-topic-select')?.value || defaultTopic;
  const activeKey = questionBank[selectedKey] ? selectedKey : defaultTopic;
  const topic = questionBank[activeKey];
  const editing = editingQuestionId && topic?.questions.find(question => question.id === editingQuestionId);
  const questions = topic?.questions || [];
  return `<section class="page-heading"><div><div class="section-kicker">CONTENT MANAGEMENT</div><h1>Teacher studio</h1><p>Keep your question bank fresh. Add, edit or remove questions for your learners.</p></div><div class="teacher-badge">${icon('users', 17)} TEACHER ACCESS</div></section>
    <div class="teacher-notice">${icon('info', 18)}<div><strong>Prototype storage note</strong><span>Changes are saved in this browser only. They are not shared with other students or devices.</span></div></div>
    <div class="teacher-layout"><section class="teacher-main-panel"><div class="panel-heading"><div><div class="section-kicker">QUESTION LIBRARY</div><h2>Manage questions</h2></div><span class="question-total">${questions.length} questions</span></div>
      <div class="topic-select-row"><label for="teacher-topic-select">Choose a topic</label><select id="teacher-topic-select" class="form-select">${topics.map(([key, item]) => `<option value="${escapeHtml(key)}" ${key === activeKey ? 'selected' : ''}>${escapeHtml(item.title)}</option>`).join('')}</select></div>
      <div class="teacher-question-list">${questions.length ? questions.map((question, index) => `<article class="teacher-question-item"><div class="teacher-q-number">${String(index + 1).padStart(2, '0')}</div><div class="teacher-q-copy"><strong>${escapeHtml(question.question)}</strong><span>${question.options.length} answer options · Correct: ${String.fromCharCode(65 + question.answer)}</span></div><div class="teacher-q-actions"><button class="icon-button small-icon-button" data-action="edit-question" data-topic="${escapeHtml(activeKey)}" data-id="${escapeHtml(question.id)}" aria-label="Edit question">${icon('edit', 16)}</button><button class="icon-button small-icon-button delete-icon" data-action="delete-question" data-topic="${escapeHtml(activeKey)}" data-id="${escapeHtml(question.id)}" aria-label="Delete question">${icon('trash', 16)}</button></div></article>`).join('') : `<div class="empty-inline">No questions in this topic. Add the first one using the form.</div>`}</div>
    </section><aside class="teacher-side-panel"><div class="panel-heading"><div><div class="section-kicker">${editing ? 'UPDATE CONTENT' : 'GROW YOUR LIBRARY'}</div><h2>${editing ? 'Edit question' : 'Add a question'}</h2></div><span class="add-question-icon">${icon(editing ? 'edit' : 'plus', 19)}</span></div>
      <form id="question-form" class="question-form"><input type="hidden" name="questionId" value="${editing ? escapeHtml(editing.id) : ''}"/><label for="q-topic">Topic</label><select name="topic" id="q-topic" class="form-select" required>${topics.map(([key, item]) => `<option value="${escapeHtml(key)}" ${key === activeKey ? 'selected' : ''}>${escapeHtml(item.title)}</option>`).join('')}</select>
      <label for="q-text">Question</label><textarea id="q-text" name="question" rows="3" placeholder="Write your question here…" required>${editing ? escapeHtml(editing.question) : ''}</textarea>
      <div class="form-label-row"><label>Answer options</label><span>4 choices</span></div>
      <div class="teacher-option-inputs">${[0,1,2,3].map(index => `<div class="teacher-option-row"><span>${String.fromCharCode(65 + index)}</span><input name="option${index}" aria-label="Option ${String.fromCharCode(65 + index)}" placeholder="Option ${String.fromCharCode(65 + index)}" value="${editing ? escapeHtml(editing.options[index] || '') : ''}" required/></div>`).join('')}</div>
      <label for="q-answer">Correct answer</label><select id="q-answer" name="answer" class="form-select" required>${[0,1,2,3].map(index => `<option value="${index}" ${editing && editing.answer === index ? 'selected' : ''}>Option ${String.fromCharCode(65 + index)}</option>`).join('')}</select>
      <label for="q-explanation">Explanation <span class="optional-label">(optional)</span></label><textarea id="q-explanation" name="explanation" rows="2" placeholder="Explain why this answer is correct…">${editing ? escapeHtml(editing.explanation || '') : ''}</textarea>
      <div class="form-action-row"><button type="submit" class="button button-primary">${editing ? 'Save changes' : 'Add question'} ${icon(editing ? 'check' : 'plus', 16)}</button>${editing ? '<button type="button" class="button button-outline" data-action="cancel-edit">Cancel</button>' : ''}</div></form>
      <form id="topic-form" class="add-topic-form"><label for="new-topic">Create a new topic</label><div class="add-topic-input-row"><input id="new-topic" name="topicName" placeholder="e.g. Mathematics" required/><button class="icon-button add-topic-button" type="submit" aria-label="Create topic">${icon('plus', 18)}</button></div></form>
    </aside></div>`;
}

function startQuiz(topicKey) {
  const topic = questionBank[topicKey];
  if (!topic || !topic.questions?.length) {
    notify('This topic does not have any questions yet.', 'error');
    return;
  }
  const shuffledQuestions = shuffle(topic.questions).map(question => {
    const optionOrder = shuffle([0, 1, 2, 3]);
    return {
      id: question.id,
      question: question.question,
      options: optionOrder.map(index => question.options[index]),
      correctIndex: optionOrder.indexOf(Number(question.answer)),
      explanation: question.explanation || ''
    };
  });
  const durationSeconds = Math.max(1, Number(topic.durationMinutes) || 10) * 60;
  currentQuiz = {
    topicKey,
    topicTitle: topic.title,
    questions: shuffledQuestions,
    answers: Array(shuffledQuestions.length).fill(null),
    index: 0,
    startedAt: Date.now(),
    deadline: Date.now() + durationSeconds * 1000,
    durationSeconds
  };
  currentResult = null;
  currentView = 'quiz';
  render();
  startTimer();
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function startTimer() {
  stopTimer();
  timerInterval = window.setInterval(tickTimer, 250);
  tickTimer();
}

function tickTimer() {
  if (!currentQuiz || currentView !== 'quiz') return;
  const remaining = Math.max(0, Math.ceil((currentQuiz.deadline - Date.now()) / 1000));
  const value = document.getElementById('timer-value');
  const timer = document.getElementById('quiz-timer');
  if (value) value.textContent = formatTime(remaining);
  if (timer) timer.classList.toggle('timer-warning', remaining <= 60);
  if (remaining <= 0) finishQuiz(true);
}

function stopTimer() {
  if (timerInterval) window.clearInterval(timerInterval);
  timerInterval = null;
}

function finishQuiz(autoSubmitted = false) {
  if (!currentQuiz || currentQuiz.finished) return;
  currentQuiz.finished = true;
  stopTimer();
  const score = currentQuiz.questions.reduce((count, question, index) => count + (currentQuiz.answers[index] === question.correctIndex ? 1 : 0), 0);
  const total = currentQuiz.questions.length;
  const percentage = Math.round((score / total) * 100);
  const timeUsed = Math.min(currentQuiz.durationSeconds, Math.max(0, Math.floor((Date.now() - currentQuiz.startedAt) / 1000)));
  const result = {
    id: makeId(), email: currentUser.email, topicKey: currentQuiz.topicKey,
    topicTitle: currentQuiz.topicTitle, date: new Date().toISOString(), score, total, percentage, timeUsed,
    review: currentQuiz.questions.map((question, index) => ({
      question: question.question,
      options: question.options,
      correctIndex: question.correctIndex,
      userAnswer: currentQuiz.answers[index],
      isCorrect: currentQuiz.answers[index] === question.correctIndex,
      explanation: question.explanation
    }))
  };
  const attempts = getAttempts();
  attempts.push(result);
  saveAttempts(attempts);
  currentResult = result;
  currentView = 'result';
  render();
  if (autoSubmitted) notify('Time is up. Your quiz was submitted automatically.', 'error');
  else notify('Quiz submitted. Your result is ready.');
}

function registerUser(form) {
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim().toLowerCase();
  const password = String(data.get('password') || '');
  const confirmPassword = String(data.get('confirmPassword') || '');
  const role = String(data.get('role') || 'student');
  if (name.length < 2) return notify('Please enter your full name.', 'error');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return notify('Enter a valid email address.', 'error');
  if (password.length < 8) return notify('Your password must have at least 8 characters.', 'error');
  if (password !== confirmPassword) return notify('The passwords do not match.', 'error');
  const users = getUsers();
  if (users.some(user => user.email === email)) return notify('An account with this email already exists.', 'error');
  const user = { name, email, password, role: role === 'teacher' ? 'teacher' : 'student', createdAt: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  signIn(user);
  notify('Account created. Welcome to QuizNest!');
}

function loginUser(form) {
  const data = new FormData(form);
  const email = String(data.get('email') || '').trim().toLowerCase();
  const password = String(data.get('password') || '');
  const user = getUsers().find(item => item.email === email && item.password === password);
  if (!user) return notify('Email or password is incorrect.', 'error');
  signIn(user);
  notify(`Welcome back, ${user.name.split(/\s+/)[0]}!`);
}

function signIn(user) {
  currentUser = { name: user.name, email: user.email, role: user.role };
  sessionStorage.setItem(STORAGE.currentUser, user.email);
  currentView = 'dashboard';
  render();
}

function handleClick(event) {
  const button = event.target.closest('[data-action], [data-view]');
  if (!button) return;
  if (button.dataset.view) {
    event.preventDefault();
    setView(button.dataset.view);
    return;
  }
  const action = button.dataset.action;
  switch (action) {
    case 'show-login': currentView = 'login'; render(); break;
    case 'show-register': currentView = 'register'; render(); break;
    case 'back-welcome': currentView = 'welcome'; render(); break;
    case 'go-dashboard': event.preventDefault(); setView('dashboard'); break;
    case 'logout': logout(); break;
    case 'toggle-menu': mobileNavOpen = !mobileNavOpen; render(); break;
    case 'start-quiz': startQuiz(button.dataset.topic); break;
    case 'select-option':
      if (!currentQuiz || currentQuiz.finished) return;
      currentQuiz.answers[currentQuiz.index] = Number(button.dataset.index);
      render();
      break;
    case 'next-question':
      if (currentQuiz.answers[currentQuiz.index] === null) return notify('Choose an answer before moving to the next question.', 'error');
      currentQuiz.index = Math.min(currentQuiz.index + 1, currentQuiz.questions.length - 1);
      render();
      break;
    case 'previous-question':
      currentQuiz.index = Math.max(0, currentQuiz.index - 1);
      render();
      break;
    case 'submit-quiz': {
      const unanswered = currentQuiz.answers.filter(answer => answer === null).length;
      if (unanswered > 0 && !window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return;
      finishQuiz(false);
      break;
    }
    case 'retake-quiz': startQuiz(currentResult.topicKey); break;
    case 'leave-quiz':
      if (window.confirm('Leave this quiz? Your current attempt will not be saved.')) {
        stopTimer(); currentQuiz = null; setView('quizzes');
      }
      break;
    case 'delete-question': deleteQuestion(button.dataset.topic, button.dataset.id); break;
    case 'edit-question':
      editingQuestionId = button.dataset.id;
      render();
      document.getElementById('question-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    case 'cancel-edit': editingQuestionId = null; render(); break;
  }
}

function handleSubmit(event) {
  const form = event.target;
  if (form.id === 'login-form') {
    event.preventDefault(); loginUser(form);
  } else if (form.id === 'register-form') {
    event.preventDefault(); registerUser(form);
  } else if (form.id === 'question-form') {
    event.preventDefault(); saveQuestionFromForm(form);
  } else if (form.id === 'topic-form') {
    event.preventDefault(); createTopic(form);
  }
}

function saveQuestionFromForm(form) {
  const data = new FormData(form);
  const topicKey = String(data.get('topic') || '');
  const questionText = String(data.get('question') || '').trim();
  const options = [0,1,2,3].map(index => String(data.get(`option${index}`) || '').trim());
  const answer = Number(data.get('answer'));
  const explanation = String(data.get('explanation') || '').trim();
  const questionId = String(data.get('questionId') || '');
  if (!questionBank[topicKey]) return notify('Please choose a valid topic.', 'error');
  if (!questionText || options.some(option => !option)) return notify('Complete the question and all four options.', 'error');
  const newQuestion = { id: questionId || makeId(), question: questionText, options, answer, explanation };
  const existingIndex = questionBank[topicKey].questions.findIndex(question => question.id === questionId);
  if (questionId && existingIndex >= 0) questionBank[topicKey].questions[existingIndex] = newQuestion;
  else questionBank[topicKey].questions.push(newQuestion);
  saveQuestionBank();
  editingQuestionId = null;
  render();
  notify(questionId ? 'Question updated.' : 'Question added to the topic.');
}

function deleteQuestion(topicKey, questionId) {
  const topic = questionBank[topicKey];
  if (!topic) return;
  if (!window.confirm('Remove this question from the question bank?')) return;
  topic.questions = topic.questions.filter(question => question.id !== questionId);
  saveQuestionBank();
  if (editingQuestionId === questionId) editingQuestionId = null;
  render();
  notify('Question removed.');
}

function createTopic(form) {
  const data = new FormData(form);
  const title = String(data.get('topicName') || '').trim();
  if (title.length < 2) return notify('Enter a topic name with at least 2 characters.', 'error');
  const key = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `topic-${Date.now()}`;
  if (questionBank[key]) return notify('A topic with that name already exists.', 'error');
  questionBank[key] = { title, description: 'A new topic added by your teacher.', icon: 'NEW', color: 'blue', durationMinutes: 10, questions: [] };
  saveQuestionBank();
  render();
  notify(`Topic “${title}” created.`);
}

function handleChange(event) {
  if (event.target.id === 'teacher-topic-select') {
    editingQuestionId = null;
    render();
  }
}

async function initialise() {
  try {
    const savedBank = localStorage.getItem(STORAGE.questionBank);
    if (savedBank) {
      questionBank = JSON.parse(savedBank);
    } else {
      const response = await fetch('./questions.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load questions.json');
      questionBank = await response.json();
    }
    const savedEmail = sessionStorage.getItem(STORAGE.currentUser);
    if (savedEmail) {
      const user = getUsers().find(item => item.email === savedEmail);
      if (user) {
        currentUser = { name: user.name, email: user.email, role: user.role };
        currentView = 'dashboard';
      }
    }
    render();
  } catch (error) {
    console.error(error);
    app.innerHTML = `<div class="load-error"><div class="brand-mark">Q<span>.</span></div><h1>We couldn't load the quiz portal.</h1><p>Open this project with a local web server (for example, VS Code Live Server) or through GitHub Pages so the question bank can be loaded.</p><p class="load-error-detail">${escapeHtml(error.message)}</p></div>`;
  }
}

app.addEventListener('click', handleClick);
app.addEventListener('submit', handleSubmit);
app.addEventListener('change', handleChange);
initialise();
