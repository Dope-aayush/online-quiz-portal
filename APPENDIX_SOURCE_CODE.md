# QuizNest — Complete Source Code Appendix

This file contains the complete source for the website. The separate files in this folder are what GitHub Pages uses.

## `index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#10182f" />
  <meta name="description" content="An accessible, responsive online quiz portal for learning and self-evaluation." />
  <title>QuizNest — Online Quiz Portal</title>
  <link rel="stylesheet" href="style.css" />
  <script src="app.js" defer></script>
</head>
<body>
  <div id="toast-root" class="toast-root" aria-live="polite" aria-atomic="true"></div>
  <div id="app" class="app-root">
    <div class="loading-screen"><div class="loading-mark">Q</div><p>Preparing your learning space…</p></div>
  </div>
</body>
</html>

```

## `style.css`

```css
:root {
  --ink: #172039;
  --ink-soft: #46516b;
  --muted: #8790a4;
  --line: #e9ebf1;
  --canvas: #f7f8fc;
  --white: #ffffff;
  --navy: #111a33;
  --navy-2: #192440;
  --purple: #7665df;
  --purple-dark: #6453cd;
  --purple-soft: #f0edff;
  --mint: #42b99b;
  --mint-soft: #e9f8f3;
  --amber: #e8a64b;
  --amber-soft: #fff5e7;
  --blue-soft: #eaf2ff;
  --danger: #dd666d;
  --shadow: 0 14px 42px rgba(27, 38, 70, .07);
  --radius: 18px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--canvas); color: var(--ink); font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 14px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }
a { color: inherit; text-decoration: none; }
button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline: 3px solid rgba(118, 101, 223, .25); outline-offset: 2px; }
::selection { background: #e5e0ff; color: var(--ink); }

.app-root { min-height: 100vh; }
.loading-screen, .load-error { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 28px; color: var(--muted); }
.loading-mark, .brand-mark { width: 43px; height: 43px; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; border-radius: 14px; background: linear-gradient(145deg, #8d7cff, #6656d0); color: #fff; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 26px; line-height: 1; font-weight: 800; box-shadow: 0 8px 20px rgba(118, 101, 223, .25); }
.brand-mark span { color: #79e0be; }
.loading-screen p { margin-top: 15px; font-size: 13px; }
.load-error h1 { color: var(--ink); font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; margin: 24px 0 8px; }
.load-error p { max-width: 520px; }
.load-error-detail { font-size: 12px; color: #a0a6b5; }

.button { min-height: 42px; border: 1px solid transparent; border-radius: 11px; padding: 0 17px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; font-weight: 700; font-size: 13px; transition: transform .18s ease, box-shadow .18s ease, background .18s ease, border-color .18s ease; white-space: nowrap; }
.button:hover:not(:disabled) { transform: translateY(-1px); }
.button:disabled { opacity: .42; cursor: not-allowed; }
.button-primary { color: #fff; background: var(--purple); box-shadow: 0 7px 17px rgba(118, 101, 223, .2); }
.button-primary:hover:not(:disabled) { background: var(--purple-dark); box-shadow: 0 10px 22px rgba(118, 101, 223, .26); }
.button-ghost { color: var(--ink-soft); background: transparent; }
.button-ghost:hover { background: #f3f2fa; }
.button-outline { background: #fff; color: var(--ink-soft); border-color: #dfe2eb; }
.button-outline:hover:not(:disabled) { border-color: #c9c3f2; background: #fbfaff; }
.button-soft { background: var(--purple-soft); color: var(--purple-dark); }
.button-white { background: #fff; color: var(--navy); box-shadow: 0 8px 18px rgba(13, 22, 45, .12); }
.button-white:hover { background: #f3f1ff; }
.button-large { min-height: 51px; border-radius: 13px; padding: 0 21px; font-size: 14px; }
.text-button { border: 0; background: transparent; color: var(--purple-dark); font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 7px; padding: 8px 0; }
.text-button:hover { color: var(--ink); }
.icon-button { width: 38px; height: 38px; border: 1px solid transparent; border-radius: 11px; background: transparent; color: #7b8498; display: inline-flex; align-items: center; justify-content: center; transition: .18s ease; }
.icon-button:hover { color: var(--purple-dark); background: var(--purple-soft); }

/* Public welcome page */
.welcome-page { min-height: 100vh; overflow: hidden; background: #fff; }
.welcome-nav { max-width: 1210px; margin: 0 auto; height: 88px; display: flex; align-items: center; justify-content: space-between; padding: 0 34px; }
.brand { display: inline-flex; align-items: center; gap: 11px; }
.brand-name { font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: var(--navy); font-size: 19px; letter-spacing: -.7px; font-weight: 800; line-height: 1.05; }
.brand-name > span { display: block; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 9px; font-weight: 600; letter-spacing: 1.2px; color: #9ba2b4; text-transform: uppercase; margin-top: 5px; }
.welcome-nav-actions { display: flex; align-items: center; gap: 21px; }
.nav-text-link { color: #6d7589; font-size: 12px; font-weight: 600; }
.nav-text-link:hover { color: var(--purple-dark); }
.welcome-hero { max-width: 1210px; min-height: 560px; margin: 0 auto; padding: 54px 34px 76px; display: grid; grid-template-columns: 1.03fr .97fr; align-items: center; gap: 32px; }
.hero-copy { padding: 0 0 20px 17px; }
.eyebrow, .section-kicker { color: #8c82d9; font-size: 10px; font-weight: 800; letter-spacing: 1.8px; }
.eyebrow { display: inline-flex; align-items: center; gap: 9px; border: 1px solid #eeeaff; background: #faf9ff; border-radius: 99px; padding: 8px 12px; }
.eyebrow-dot, .live-dot { width: 7px; height: 7px; display: inline-block; border-radius: 50%; background: #5cc8a7; box-shadow: 0 0 0 4px rgba(92, 200, 167, .12); }
.hero-copy h1 { font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: #151e38; font-weight: 800; font-size: clamp(47px, 5.3vw, 68px); letter-spacing: -3.5px; line-height: 1.1; margin: 24px 0 18px; }
.hero-copy h1 span { color: var(--purple); position: relative; }
.hero-copy h1 span::after { content: ''; position: absolute; z-index: -1; height: 12px; left: 1px; right: 0; bottom: 3px; border-radius: 8px; background: #e8e3ff; }
.hero-subtitle { max-width: 465px; color: #798197; font-size: 15px; line-height: 1.85; margin: 0 0 27px; }
.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 11px; }
.hero-trust { display: flex; align-items: center; flex-wrap: wrap; gap: 9px; margin-top: 30px; color: #9299aa; font-size: 10px; font-weight: 600; }
.mini-avatars { display: flex; margin-right: 2px; }
.mini-avatars span { width: 24px; height: 24px; margin-left: -5px; display: grid; place-items: center; border: 2px solid white; border-radius: 50%; background: #e6e1ff; color: #6254bc; font-size: 7px; font-weight: 800; }
.mini-avatars span:first-child { margin-left: 0; background: #ffe4d5; color: #ac7350; }
.mini-avatars span:nth-child(2) { background: #ddf5ed; color: #368b72; }
.mini-avatars span:nth-child(3) { background: #e3edff; color: #4c70a8; }
.mini-avatars span:last-child { background: #202b49; color: #fff; }
.trust-divider { width: 1px; height: 14px; margin: 0 3px; background: #e1e4ed; }
.hero-art { min-height: 480px; position: relative; display: flex; align-items: center; justify-content: center; }
.art-orbit { position: absolute; border: 1px solid #eeebff; border-radius: 50%; transform: rotate(-22deg); }
.orbit-one { width: 440px; height: 330px; }
.orbit-two { width: 520px; height: 385px; border-color: #f4f2ff; }
.quiz-preview-card { position: relative; z-index: 2; width: min(355px, 80%); padding: 23px 25px 20px; border: 1px solid #f0eff7; border-radius: 20px; background: #fff; box-shadow: 0 25px 65px rgba(42, 37, 91, .14); transform: rotate(2deg); }
.preview-top { display: flex; justify-content: space-between; align-items: center; }
.preview-pill { font-size: 8px; letter-spacing: 1px; font-weight: 800; color: #8878dc; border-radius: 99px; padding: 6px 9px; background: #f3f0ff; }
.preview-dots { letter-spacing: 3px; color: #bec2ce; font-size: 12px; }
.preview-progress { height: 5px; border-radius: 9px; margin: 17px 0 19px; overflow: hidden; background: #f0eff7; }
.preview-progress span { display: block; width: 42%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #9b8cf0, #6f5fe0); }
.preview-count { font-size: 8px; font-weight: 800; color: #a2a7b7; letter-spacing: 1.2px; }
.preview-count span { color: #c0c3ce; }
.quiz-preview-card h3 { margin: 8px 0 17px; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 17px; line-height: 1.45; letter-spacing: -.5px; }
.preview-option { display: flex; align-items: center; gap: 11px; min-height: 37px; padding: 6px 10px; border: 1px solid #eff0f5; border-radius: 9px; margin-top: 8px; color: #778097; font-size: 10px; font-weight: 600; }
.preview-option > span { width: 21px; height: 21px; display: grid; place-items: center; border-radius: 6px; background: #f3f4f8; color: #8991a4; font-size: 9px; font-weight: 800; }
.preview-option-selected { border-color: #d9d2ff; color: #5446b5; background: #faf9ff; }
.preview-option-selected > span { background: #7665df; color: #fff; }
.preview-option-selected b { margin-left: auto; color: #7665df; display: inline-flex; }
.preview-card-footer { display: flex; justify-content: space-between; padding-top: 14px; margin-top: 13px; border-top: 1px solid #f1f1f5; font-size: 8px; color: #9ca3b2; }
.preview-card-footer span { display: inline-flex; align-items: center; gap: 5px; }
.floating-chip { position: absolute; z-index: 3; top: 35px; right: 14px; padding: 10px 13px; border-radius: 11px; color: #5b4eb2; background: #fff; box-shadow: 0 12px 32px rgba(42, 37, 91, .11); font-size: 10px; font-weight: 700; display: inline-flex; align-items: center; gap: 7px; transform: rotate(5deg); }
.floating-score { position: absolute; z-index: 4; bottom: 50px; left: 0; display: flex; align-items: center; gap: 10px; padding: 12px 15px; background: #fff; border: 1px solid #f0eff7; border-radius: 13px; box-shadow: 0 14px 32px rgba(42, 37, 91, .12); transform: rotate(-4deg); }
.score-icon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; color: #bb8a2a; background: #fff5dc; }
.floating-score strong { display: block; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: var(--navy); font-size: 16px; }
.floating-score span { color: #9298a9; font-size: 9px; }
.score-spark { color: #e9b558; font-size: 16px; margin-left: 6px; }
.floating-note { position: absolute; z-index: 1; right: 0; bottom: 54px; color: #9ba1b3; font-size: 10px; line-height: 1.7; transform: rotate(4deg); }
.floating-note strong { color: #7567c9; }
.welcome-features { background: #fafaff; text-align: center; padding: 78px 30px 88px; }
.welcome-features h2, .welcome-bottom-cta h2 { font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: var(--navy); letter-spacing: -1.5px; font-size: 34px; line-height: 1.24; margin: 12px 0 38px; }
.feature-grid { max-width: 1000px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin: 0 auto; text-align: left; }
.feature-card { min-height: 190px; padding: 24px; border: 1px solid #efeff7; border-radius: 16px; background: #fff; }
.feature-icon { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 12px; margin-bottom: 17px; }
.feature-violet { color: #7665df; background: #f0edff; }
.feature-mint { color: #36a889; background: #e8f8f2; }
.feature-amber { color: #d69b3e; background: #fff5e6; }
.feature-card h3 { margin: 0 0 7px; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 15px; letter-spacing: -.3px; }
.feature-card p { margin: 0; max-width: 260px; color: #828ba0; font-size: 12px; line-height: 1.75; }
.welcome-bottom-cta { max-width: 1000px; margin: 72px auto; padding: 34px 42px; border-radius: 22px; display: flex; align-items: center; justify-content: space-between; gap: 20px; background: var(--navy); overflow: hidden; position: relative; }
.welcome-bottom-cta::after { content: ''; width: 300px; height: 300px; border: 1px solid rgba(255,255,255,.08); border-radius: 50%; position: absolute; top: -150px; right: 100px; box-shadow: 0 0 0 30px rgba(255,255,255,.025), 0 0 0 60px rgba(255,255,255,.02); }
.welcome-bottom-cta .section-kicker { color: #9d91f1; }
.welcome-bottom-cta h2 { color: #fff; font-size: 27px; margin: 10px 0 0; }
.welcome-bottom-cta .button { z-index: 1; }
.welcome-footer { max-width: 1210px; margin: 0 auto; padding: 0 34px 25px; display: flex; justify-content: space-between; gap: 15px; color: #9aa1b1; font-size: 10px; }

/* Login / registration */
.auth-page { min-height: 100vh; display: grid; grid-template-columns: minmax(360px, .9fr) 1.1fr; background: #fff; }
.auth-aside { min-height: 100vh; padding: 34px 42px; display: flex; flex-direction: column; color: #fff; background: var(--navy); position: relative; overflow: hidden; }
.auth-aside::before, .auth-aside::after { content: ''; position: absolute; border: 1px solid rgba(255,255,255,.09); border-radius: 50%; }
.auth-aside::before { width: 490px; height: 490px; left: -210px; bottom: -160px; box-shadow: 0 0 0 35px rgba(255,255,255,.025), 0 0 0 70px rgba(255,255,255,.02); }
.auth-aside::after { width: 300px; height: 300px; right: -150px; top: 23%; }
.auth-aside .brand-name { color: #fff; }
.auth-aside .brand-name > span { color: #a5aec1; }
.auth-aside-copy { position: relative; z-index: 1; margin: auto 0; max-width: 440px; padding: 50px 0; }
.auth-aside-copy .section-kicker { color: #a99ef5; }
.auth-aside-copy h1 { margin: 17px 0; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: clamp(36px, 4vw, 48px); line-height: 1.14; letter-spacing: -2px; }
.auth-aside-copy h1 span { color: #9d90f5; }
.auth-aside-copy p { max-width: 350px; color: #aab2c5; font-size: 13px; line-height: 1.85; }
.auth-aside-quote { position: relative; z-index: 1; color: #b5bdd0; font-size: 11px; }
.auth-aside-quote strong { display: block; color: #fff; margin-top: 5px; }
.auth-main { padding: 34px; display: flex; align-items: center; justify-content: center; }
.auth-form-wrap { width: min(420px, 100%); }
.auth-back { border: 0; background: transparent; color: #8a92a5; padding: 6px 0; margin-bottom: 28px; display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; }
.auth-back:hover { color: var(--purple-dark); }
.auth-form-wrap h2 { margin: 0 0 7px; color: var(--navy); font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 29px; letter-spacing: -1px; }
.auth-form-wrap > p { margin: 0 0 28px; color: #858da1; font-size: 12px; }
.form-field { display: block; margin: 0 0 16px; }
.form-field > span, .question-form > label, .topic-select-row label, .add-topic-form label { display: block; margin: 0 0 7px; color: #4f5a72; font-size: 11px; font-weight: 700; }
.input-wrap { position: relative; }
.input-wrap > svg { position: absolute; left: 13px; top: 50%; color: #a3a9b8; transform: translateY(-50%); pointer-events: none; }
.form-field input, .question-form input, .question-form textarea, .question-form select, .add-topic-form input, .form-select { width: 100%; min-height: 45px; border: 1px solid #e4e7ef; border-radius: 10px; background: #fff; padding: 0 13px; color: var(--ink); outline: none; font-size: 12px; transition: border-color .15s ease, box-shadow .15s ease; }
.input-wrap input { padding-left: 41px; }
.form-field input:focus, .question-form input:focus, .question-form textarea:focus, .question-form select:focus, .add-topic-form input:focus, .form-select:focus { border-color: #aaa0ed; box-shadow: 0 0 0 3px rgba(118, 101, 223, .09); }
.form-field input::placeholder, .question-form input::placeholder, .question-form textarea::placeholder, .add-topic-form input::placeholder { color: #b3b9c7; }
.form-field textarea { resize: vertical; }
.role-select { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin: 0 0 16px; }
.role-option { display: flex; align-items: center; gap: 9px; min-height: 43px; border: 1px solid #e4e7ef; border-radius: 10px; padding: 0 12px; color: #69738a; font-size: 11px; font-weight: 600; cursor: pointer; }
.role-option:has(input:checked) { border-color: #b4aaf0; background: #faf9ff; color: #5e50c1; }
.role-option input { accent-color: var(--purple); }
.auth-submit { width: 100%; min-height: 48px; margin-top: 6px; }
.auth-switch { margin: 21px 0 0 !important; text-align: center; color: #8d95a6 !important; }
.auth-switch button { padding: 0; border: 0; background: transparent; color: var(--purple-dark); font-size: inherit; font-weight: 700; }
.auth-disclaimer { display: flex; gap: 8px; align-items: flex-start; margin-top: 19px; color: #9da4b2; font-size: 10px; line-height: 1.6; }
.auth-disclaimer svg { flex: 0 0 auto; color: #9b91dc; }

/* Signed-in workspace */
.workspace { min-height: 100vh; display: flex; }
.sidebar { width: 252px; flex: 0 0 252px; padding: 27px 18px 18px; display: flex; flex-direction: column; background: #fff; border-right: 1px solid #eceef3; min-height: 100vh; z-index: 20; }
.sidebar .brand { padding: 0 8px 38px; }
.sidebar .brand-mark { width: 38px; height: 38px; border-radius: 12px; font-size: 23px; }
.sidebar .brand-name { font-size: 17px; }
.sidebar .brand-name > span { font-size: 8px; }
.side-label { padding: 0 12px; margin: 0 0 10px; color: #b1b6c3; font-size: 9px; font-weight: 800; letter-spacing: 1.5px; }
.side-nav { display: flex; flex-direction: column; gap: 5px; }
.nav-link { width: 100%; min-height: 45px; display: flex; align-items: center; gap: 12px; padding: 0 12px; border: 0; border-radius: 10px; background: transparent; color: #828ba0; font-size: 12px; font-weight: 600; text-align: left; transition: .16s ease; }
.nav-link:hover { background: #f8f7ff; color: var(--purple-dark); }
.nav-link.active { background: #f1efff; color: #6858cc; }
.nav-link.active svg { color: #7868dc; }
.nav-tag { margin-left: auto; color: #9b8ee8; border-radius: 5px; background: #e8e4ff; padding: 3px 5px; font-size: 7px; letter-spacing: .8px; }
.sidebar-bottom { margin-top: auto; }
.side-tip { padding: 16px 14px; border-radius: 13px; background: #f8f7ff; margin: 0 0 18px; }
.tip-icon { width: 29px; height: 29px; margin-bottom: 10px; display: grid; place-items: center; border-radius: 9px; background: #eae6ff; color: #7767d7; }
.side-tip strong { display: block; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 11px; color: #3c4660; }
.side-tip p { margin: 5px 0 0; color: #9098ab; font-size: 9px; line-height: 1.65; }
.profile-row { display: flex; align-items: center; gap: 9px; padding: 13px 3px 0; border-top: 1px solid #eff0f4; }
.profile-avatar, .topbar-avatar { width: 34px; height: 34px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 11px; color: #6556c7; background: #eeeaff; font-size: 10px; font-weight: 800; }
.profile-copy { min-width: 0; flex: 1; }
.profile-copy strong { display: block; overflow: hidden; color: #3e4860; font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }
.profile-copy span { display: block; color: #a1a7b5; font-size: 9px; margin-top: 2px; }
.logout-button { border: 0; background: transparent; color: #a2a9b7; padding: 7px; border-radius: 8px; }
.logout-button:hover { color: #d36b76; background: #fff1f2; }
.main-column { min-width: 0; flex: 1; }
.topbar { height: 75px; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 0 42px; background: #fff; border-bottom: 1px solid #eceef3; }
.breadcrumb { display: flex; align-items: center; gap: 10px; color: #a0a6b4; font-size: 11px; }
.breadcrumb strong { color: #4c566f; font-size: 11px; font-weight: 700; }
.crumb-slash { color: #d0d3dd; }
.topbar-right { display: flex; align-items: center; gap: 15px; }
.topbar-date { color: #9ba2b1; font-size: 10px; }
.topbar-avatar { width: 33px; height: 33px; border-radius: 50%; }
.mobile-menu-button { display: none; }
.page-content { max-width: 1500px; margin: 0 auto; padding: 38px 42px 65px; }
.page-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 27px; }
.page-heading .section-kicker { margin-bottom: 7px; }
.page-heading h1, .result-heading h1 { margin: 0; color: #1b2540; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 28px; font-weight: 800; letter-spacing: -1.15px; line-height: 1.25; }
.page-heading p, .result-heading p { margin: 8px 0 0; color: #8a92a5; font-size: 12px; }
.page-heading > .button { align-self: center; }
.wave { display: inline-block; color: #e9ae58; font-size: 20px; vertical-align: 3px; margin-left: 2px; }
.heading-side-note { display: flex; align-items: center; gap: 8px; color: #9a91dc; font-size: 10px; font-weight: 700; }

.dashboard-banner { min-height: 235px; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; padding: 30px 42px; border-radius: 18px; color: #fff; background: linear-gradient(112deg, #202b4d, #303a68 70%, #514a8b); box-shadow: 0 12px 32px rgba(33, 43, 80, .13); }
.banner-pattern { position: absolute; inset: 0; opacity: .18; background-image: radial-gradient(rgba(255,255,255,.5) .65px, transparent .65px); background-size: 17px 17px; mask-image: linear-gradient(90deg, #000, transparent 70%); }
.banner-content { z-index: 1; }
.banner-label { color: #b7b1ed; font-size: 9px; font-weight: 800; letter-spacing: 1.6px; }
.banner-content h2 { margin: 12px 0 9px; color: #fff; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 27px; letter-spacing: -.8px; line-height: 1.2; }
.banner-content p { margin: 0 0 18px; color: #c1c7da; font-size: 11px; }
.banner-content .button { min-height: 39px; padding: 0 14px; font-size: 11px; }
.banner-art { position: absolute; right: 7%; top: 0; width: 300px; height: 100%; }
.banner-circle { position: absolute; border-radius: 50%; }
.circle-back { width: 185px; height: 185px; top: 27px; right: 45px; background: rgba(173, 163, 255, .16); border: 1px solid rgba(255,255,255,.16); }
.circle-front { width: 125px; height: 125px; top: 58px; right: 75px; background: linear-gradient(145deg, #9689ee, #7061cf); box-shadow: 0 15px 30px rgba(15, 19, 51, .2); }
.banner-check { position: absolute; top: 101px; right: 119px; color: #fff; }
.banner-star { position: absolute; color: #f3d28e; }
.star-a { top: 37px; right: 42px; font-size: 25px; }
.star-b { bottom: 34px; right: 210px; font-size: 27px; color: #a7eddb; }
.banner-number { position: absolute; bottom: 24px; right: 15px; color: rgba(255,255,255,.76); font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 1px; }
.banner-number span { color: rgba(255,255,255,.43); font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 7px; }
.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 18px; }
.stat-card { min-height: 130px; padding: 17px 19px; border: 1px solid #eceef3; border-radius: 14px; background: #fff; }
.stat-top { display: flex; align-items: center; justify-content: space-between; }
.stat-label { color: #a1a7b5; font-size: 8px; font-weight: 800; letter-spacing: 1.1px; }
.stat-icon { width: 31px; height: 31px; border-radius: 9px; display: grid; place-items: center; }
.stat-icon-violet { color: #796bd8; background: #f0edff; }
.stat-icon-mint { color: #3daa8c; background: #eaf8f2; }
.stat-icon-amber { color: #d69c45; background: #fff5e6; }
.stat-value { margin-top: 6px; color: #212b46; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 26px; font-weight: 800; letter-spacing: -1px; }
.stat-unit { color: #9ca3b1; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 10px; font-weight: 500; letter-spacing: 0; }
.stat-foot { color: #9ba2b1; font-size: 9px; margin-top: 2px; }
.content-section { margin-top: 37px; }
.section-heading-row { display: flex; align-items: end; justify-content: space-between; gap: 15px; margin-bottom: 17px; }
.section-heading-row .section-kicker { margin-bottom: 5px; }
.section-heading-row h2 { margin: 0; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: #26304a; font-size: 18px; font-weight: 800; letter-spacing: -.5px; }
.topic-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 13px; }
.topic-card { min-width: 0; min-height: 205px; border: 1px solid #eceef3; border-radius: 14px; background: #fff; padding: 17px; transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
.topic-card:hover { transform: translateY(-3px); border-color: #ddd8fb; box-shadow: 0 14px 30px rgba(41, 48, 88, .07); }
.topic-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.topic-icon { width: 37px; height: 37px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 11px; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 12px; font-weight: 800; }
.topic-violet { color: #7768d3; background: #f0edff; }
.topic-amber { color: #b47a24; background: #fff4e1; }
.topic-blue { color: #4c7fc1; background: #eaf2ff; }
.topic-mint { color: #329c7e; background: #e7f8f1; }
.topic-duration { color: #a3a9b6; font-size: 9px; display: inline-flex; align-items: center; gap: 4px; }
.topic-card h3 { margin: 17px 0 6px; color: #29334c; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 13px; font-weight: 800; }
.topic-card p { min-height: 34px; margin: 0; color: #929aab; font-size: 10px; line-height: 1.65; }
.topic-card-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; padding-top: 11px; border-top: 1px solid #f0f1f5; color: #a0a6b3; font-size: 9px; }
.round-arrow { width: 28px; height: 28px; display: grid; place-items: center; border: 0; border-radius: 9px; color: #7565d1; background: #f0edff; transition: .18s ease; }
.round-arrow:hover { background: #7665df; color: #fff; }
.recent-section { margin-top: 38px; }
.table-card { border: 1px solid #eceef3; border-radius: 14px; background: #fff; overflow: hidden; }
.table-scroll { width: 100%; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th { padding: 14px 20px; color: #a2a8b6; background: #fcfcfe; font-size: 8px; font-weight: 800; letter-spacing: 1px; white-space: nowrap; }
td { padding: 15px 20px; border-top: 1px solid #f0f1f5; color: #818a9d; font-size: 10px; white-space: nowrap; }
td strong { color: #4d5870; font-weight: 700; }
.table-topic { display: flex; align-items: center; gap: 9px; }
.table-topic-dot { width: 7px; height: 7px; border-radius: 50%; background: #8f82e8; box-shadow: 0 0 0 4px #f1efff; }
.score-chip { display: inline-flex; min-width: 43px; justify-content: center; padding: 4px 8px; border-radius: 6px; font-size: 9px; font-weight: 800; }
.score-chip-good { color: #329b7c; background: #e9f8f2; }
.score-chip-low { color: #bd8842; background: #fff5e7; }
.empty-state { min-height: 260px; padding: 36px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; border: 1px dashed #dfe2eb; border-radius: 15px; background: rgba(255,255,255,.6); }
.compact-empty { min-height: 210px; border: 1px dashed #e1e3ec; }
.empty-illustration { width: 53px; height: 53px; display: grid; place-items: center; border-radius: 16px; background: #f1efff; color: #7969d8; margin-bottom: 14px; }
.empty-state h3 { margin: 0; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; color: #3b4660; font-size: 15px; }
.empty-state p { max-width: 340px; margin: 7px 0 18px; color: #9aa1b0; font-size: 11px; }

/* Quizzes page */
.quiz-intro-strip { display: flex; align-items: center; gap: 13px; min-height: 76px; padding: 14px 19px; border: 1px solid #e8e5ff; border-radius: 13px; background: #faf9ff; }
.intro-strip-icon { width: 41px; height: 41px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 12px; color: #7868d9; background: #efecff; }
.quiz-intro-strip > div:nth-child(2) { display: flex; flex-direction: column; gap: 3px; }
.quiz-intro-strip strong { color: #4f4b80; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 11px; }
.quiz-intro-strip span { color: #9493ae; font-size: 10px; }
.intro-strip-meta { margin-left: auto; min-width: 55px; padding-left: 18px; border-left: 1px solid #e9e6fa; text-align: center; }
.intro-strip-meta strong { display: block; color: #6d5fd0; font-size: 19px; line-height: 1.1; }
.intro-strip-meta span { font-size: 7px; letter-spacing: 1px; font-weight: 800; }
.listing-heading { margin-top: 34px; }
.topic-grid-large { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.topic-grid-large .topic-card { min-height: 218px; padding: 20px; }
.topic-grid-large .topic-card h3 { margin-top: 19px; font-size: 15px; }
.topic-grid-large .topic-card p { font-size: 11px; }

/* Quiz session */
.quiz-workspace { max-width: 900px; margin: 0 auto; }
.quiz-topline { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 32px; }
.back-link { display: inline-flex; align-items: center; gap: 5px; border: 0; padding: 7px 0; background: transparent; color: #8b93a5; font-size: 10px; font-weight: 700; }
.back-link:hover { color: var(--purple-dark); }
.quiz-topic-label { color: #788197; font-size: 10px; font-weight: 700; display: inline-flex; align-items: center; gap: 9px; }
.quiz-topic-label .live-dot { width: 6px; height: 6px; }
.dot-separator { color: #c8cbd5; }
.quiz-timer { min-width: 97px; min-height: 40px; display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: 10px; color: #5c53ac; background: #f0edff; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 13px; font-weight: 800; letter-spacing: .5px; }
.quiz-timer svg { color: #7d70d8; }
.quiz-timer.timer-warning { color: #bd565f; background: #fff0f0; animation: pulse 1.5s infinite; }
.quiz-timer.timer-warning svg { color: #d75c65; }
@keyframes pulse { 50% { box-shadow: 0 0 0 5px rgba(221,102,109,.08); } }
.quiz-progress-row { display: flex; align-items: center; justify-content: space-between; color: #979eae; font-size: 9px; font-weight: 700; letter-spacing: .8px; }
.quiz-progress-row strong { color: #6455c2; }
.quiz-progress-row .muted { color: #b6bac5; }
.quiz-progress-track { height: 5px; margin: 10px 0 22px; overflow: hidden; border-radius: 9px; background: #e9eaf1; }
.quiz-progress-track span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #9c8ef0, #6f60d5); transition: width .25s ease; }
.question-panel { padding: 38px 44px 25px; border: 1px solid #eceef3; border-radius: 17px; background: #fff; box-shadow: var(--shadow); }
.question-overline { color: #9d92e0; font-size: 8px; font-weight: 800; letter-spacing: 1.5px; }
.question-panel h1 { max-width: 700px; margin: 11px 0 8px; color: #222d48; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 23px; letter-spacing: -.7px; line-height: 1.45; }
.question-instruction { margin: 0 0 25px; color: #9ba2b1; font-size: 10px; }
.answer-list { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
.answer-option { min-height: 62px; display: flex; align-items: center; gap: 12px; padding: 10px 13px; border: 1px solid #e9ebf1; border-radius: 11px; background: #fff; color: #637087; text-align: left; font-size: 11px; line-height: 1.5; transition: .16s ease; }
.answer-option:hover { border-color: #c8c0f3; background: #fcfbff; }
.answer-option.selected { border-color: #9e91e9; color: #5145a6; background: #f7f5ff; box-shadow: 0 0 0 2px rgba(118,101,223,.07); }
.answer-letter { width: 28px; height: 28px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 8px; color: #949bad; background: #f3f4f8; font-size: 10px; font-weight: 800; }
.answer-option.selected .answer-letter { color: #fff; background: #7767d7; }
.answer-text { flex: 1; }
.answer-check { color: #7665df; display: inline-flex; }
.question-panel-footer { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 29px; padding-top: 20px; border-top: 1px solid #f0f1f5; }
.keyboard-hint { display: inline-flex; align-items: center; gap: 6px; color: #a4aab8; font-size: 9px; }
.keyboard-hint svg { color: #77bca6; }
.quiz-controls { display: flex; align-items: center; gap: 9px; }
.quiz-controls .button { min-height: 40px; font-size: 10px; padding: 0 13px; }
.quiz-bottom-note { display: flex; justify-content: center; align-items: center; gap: 7px; color: #a0a7b5; font-size: 9px; margin-top: 18px; }
.quiz-bottom-note svg { color: #9b90df; }

/* Result page */
.result-page { max-width: 1000px; margin: 0 auto; }
.result-heading { text-align: center; margin-bottom: 25px; }
.result-heading h1 { font-size: 30px; }
.result-summary-card { display: grid; grid-template-columns: 1.2fr .8fr; gap: 22px; padding: 25px 29px; border: 1px solid #eceef3; border-radius: 17px; background: #fff; box-shadow: var(--shadow); }
.result-score-side { display: flex; align-items: center; gap: 24px; }
.score-ring { width: 121px; height: 121px; flex: 0 0 auto; position: relative; }
.score-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.ring-track, .ring-progress { fill: none; stroke-width: 9; }
.ring-track { stroke: #efeff6; }
.ring-progress { stroke: #7b6bdd; stroke-linecap: round; }
.ring-label { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.ring-label strong { color: #26304a; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 24px; letter-spacing: -1px; }
.ring-label span { color: #a0a6b5; font-size: 7px; font-weight: 800; letter-spacing: 1px; }
.result-feedback-pill { display: inline-flex; align-items: center; gap: 5px; padding: 5px 8px; border-radius: 6px; font-size: 8px; font-weight: 800; }
.feedback-excellent { color: #319878; background: #e7f8f0; }
.feedback-good { color: #6255bd; background: #f0edff; }
.feedback-fair { color: #b17a2b; background: #fff4e3; }
.feedback-practise { color: #bf6269; background: #fff0f1; }
.result-score-copy h2 { margin: 10px 0 5px; color: #29344e; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 18px; letter-spacing: -.5px; }
.result-score-copy p { margin: 0; color: #969eae; font-size: 10px; }
.result-metrics { display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; border-left: 1px solid #eff0f4; }
.result-metrics > div { padding: 7px 13px; border-right: 1px solid #eff0f4; }
.result-metrics > div:last-child { border-right: 0; }
.result-metrics span { display: block; color: #a2a8b6; font-size: 7px; font-weight: 800; letter-spacing: .9px; }
.result-metrics strong { display: block; margin-top: 8px; color: #34405a; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 19px; }
.result-metrics small { color: #a4aab8; font-size: 10px; }
.result-metrics .metric-correct { color: #40a789; }
.result-metrics .metric-wrong { color: #d5797e; }
.result-actions { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; padding: 18px 0 25px; }
.result-actions .button { min-height: 40px; font-size: 10px; }
.review-heading { align-items: end; margin: 10px 0 15px; }
.review-heading p { margin: 5px 0 0; color: #969eae; font-size: 10px; }
.review-count { color: #929aab; font-size: 9px; }
.review-list { display: grid; gap: 11px; }
.review-card { padding: 18px 21px; border: 1px solid #eceef3; border-radius: 13px; background: #fff; }
.review-card-top { display: flex; justify-content: space-between; align-items: center; }
.review-number { color: #a3a9b7; font-size: 8px; font-weight: 800; letter-spacing: 1px; }
.review-status { display: inline-flex; align-items: center; gap: 5px; font-size: 9px; font-weight: 700; }
.review-correct .review-status { color: #40a788; }
.review-incorrect .review-status { color: #d16e76; }
.review-card h3 { margin: 9px 0 13px; color: #3c4760; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 12px; line-height: 1.5; }
.review-answer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
.review-answer { min-height: 56px; padding: 9px 12px; border-radius: 8px; background: #f8f8fb; border: 1px solid #eff0f4; }
.review-answer span { display: block; color: #a4aab8; font-size: 7px; font-weight: 800; letter-spacing: .8px; }
.review-answer strong { display: block; margin-top: 4px; color: #637087; font-size: 10px; font-weight: 600; }
.answer-good { background: #f0faf6; border-color: #e0f3eb; }
.answer-good strong { color: #399a7a; }
.answer-bad { background: #fff6f6; border-color: #fae9e9; }
.answer-bad strong { color: #c86d73; }
.answer-explanation { display: flex; align-items: flex-start; gap: 7px; margin: 11px 0 0; color: #8992a4; font-size: 9px; line-height: 1.6; }
.answer-explanation span { color: #9c91e3; flex: 0 0 auto; }

/* History page */
.history-overview { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid #eceef3; border-radius: 14px; background: #fff; padding: 18px 22px; }
.history-overview-item { padding: 2px 18px; border-right: 1px solid #eff0f4; }
.history-overview-item:first-child { padding-left: 0; }
.history-overview-item:last-child { border: 0; }
.history-overview-item span { display: block; color: #9fa6b4; font-size: 8px; font-weight: 800; letter-spacing: 1px; }
.history-overview-item strong { display: block; margin-top: 5px; color: #28334f; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 23px; }
.history-table-heading { margin-top: 33px; }
.history-table-card td { padding-top: 17px; padding-bottom: 17px; }

/* Teacher studio */
.teacher-badge { display: inline-flex; align-items: center; gap: 7px; padding: 8px 11px; border: 1px solid #e8e3ff; border-radius: 8px; color: #7364cf; background: #f6f4ff; font-size: 8px; font-weight: 800; letter-spacing: .7px; }
.teacher-notice { display: flex; align-items: center; gap: 11px; padding: 12px 15px; border: 1px solid #e9e5ff; border-radius: 11px; background: #faf9ff; color: #8579d4; margin-bottom: 17px; }
.teacher-notice > svg { flex: 0 0 auto; }
.teacher-notice strong { display: block; color: #5b568e; font-size: 10px; }
.teacher-notice span { display: block; margin-top: 2px; color: #9996b7; font-size: 9px; }
.teacher-layout { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(290px, .8fr); align-items: start; gap: 16px; }
.teacher-main-panel, .teacher-side-panel { min-width: 0; padding: 20px; border: 1px solid #eceef3; border-radius: 14px; background: #fff; }
.panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
.panel-heading .section-kicker { font-size: 8px; }
.panel-heading h2 { margin: 4px 0 0; color: #2a354f; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 15px; letter-spacing: -.3px; }
.question-total { padding: 5px 8px; border-radius: 6px; color: #7668ce; background: #f1efff; font-size: 8px; font-weight: 800; }
.topic-select-row { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px solid #f0f1f5; border-bottom: 1px solid #f0f1f5; }
.topic-select-row label { flex: 0 0 auto; margin: 0; }
.topic-select-row .form-select { width: auto; min-width: 180px; min-height: 36px; padding: 0 10px; font-size: 10px; }
.teacher-question-list { max-height: 620px; overflow-y: auto; }
.teacher-question-item { display: flex; align-items: flex-start; gap: 11px; padding: 15px 2px; border-bottom: 1px solid #f0f1f5; }
.teacher-question-item:last-child { border-bottom: 0; }
.teacher-q-number { width: 27px; height: 27px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 8px; color: #796bd1; background: #f1efff; font-size: 8px; font-weight: 800; }
.teacher-q-copy { flex: 1; min-width: 0; }
.teacher-q-copy strong { display: block; color: #4c5770; font-size: 10px; line-height: 1.5; }
.teacher-q-copy span { display: block; margin-top: 5px; color: #a2a8b5; font-size: 8px; }
.teacher-q-actions { display: flex; gap: 3px; }
.small-icon-button { width: 29px; height: 29px; border: 1px solid #eff0f5; border-radius: 8px; }
.delete-icon:hover { color: #d4656e; background: #fff0f1; }
.empty-inline { padding: 35px 10px; text-align: center; color: #a0a7b5; font-size: 10px; }
.add-question-icon { width: 31px; height: 31px; display: grid; place-items: center; border-radius: 9px; color: #7666d1; background: #f0edff; }
.question-form { display: flex; flex-direction: column; }
.question-form > label { margin-top: 12px; }
.question-form > label:first-of-type { margin-top: 0; }
.question-form input, .question-form select { min-height: 38px; font-size: 10px; border-radius: 8px; }
.question-form textarea { padding: 10px 11px; min-height: 65px; resize: vertical; font-size: 10px; border-radius: 8px; }
.question-form .form-select { padding: 0 10px; }
.form-label-row { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
.form-label-row label { color: #4f5a72; font-size: 11px; font-weight: 700; }
.form-label-row span, .optional-label { color: #adb3bf; font-size: 8px; font-weight: 500; }
.teacher-option-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.teacher-option-row { display: flex; align-items: center; gap: 6px; }
.teacher-option-row > span { width: 23px; height: 25px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 6px; background: #f3f2fa; color: #8175d1; font-size: 8px; font-weight: 800; }
.teacher-option-row input { min-width: 0; padding: 0 7px; }
.form-action-row { display: flex; gap: 7px; margin-top: 17px; }
.form-action-row .button { min-height: 38px; padding: 0 12px; font-size: 9px; }
.add-topic-form { border-top: 1px solid #f0f1f5; padding-top: 15px; margin-top: 18px; }
.add-topic-input-row { display: flex; gap: 7px; }
.add-topic-form input { min-height: 38px; border-radius: 8px; font-size: 10px; }
.add-topic-button { width: 38px; height: 38px; flex: 0 0 auto; border-radius: 8px; color: #fff; background: var(--purple); }
.add-topic-button:hover { color: #fff; background: var(--purple-dark); }

/* Toasts */
.toast-root { position: fixed; z-index: 1000; top: 18px; right: 18px; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
.toast { display: flex; align-items: center; gap: 9px; min-width: 230px; max-width: min(390px, calc(100vw - 36px)); padding: 12px 15px; border: 1px solid #e8eaf0; border-radius: 11px; color: #48536b; background: #fff; box-shadow: 0 12px 34px rgba(26, 37, 68, .15); font-size: 11px; animation: toast-in .2s ease both; }
.toast svg { flex: 0 0 auto; color: #44a98b; }
.toast-error svg { color: #d56c74; }
.toast-out { opacity: 0; transform: translateY(-5px); transition: .2s ease; }
@keyframes toast-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 1100px) {
  .sidebar { width: 225px; flex-basis: 225px; }
  .topbar { padding: 0 28px; }
  .page-content { padding: 32px 28px 55px; }
  .topic-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .topic-grid-large { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .teacher-layout { grid-template-columns: minmax(0, 1.2fr) minmax(275px, .8fr); }
  .banner-art { right: 3%; }
}

@media (max-width: 780px) {
  .welcome-nav { height: 74px; padding: 0 22px; }
  .welcome-nav-actions { gap: 8px; }
  .welcome-nav-actions .nav-text-link { display: none; }
  .welcome-nav-actions .button { min-height: 37px; padding: 0 11px; font-size: 10px; }
  .welcome-hero { padding: 44px 22px 55px; grid-template-columns: 1fr; gap: 15px; }
  .hero-copy { padding: 0; text-align: center; }
  .hero-copy h1 { font-size: clamp(43px, 10vw, 59px); letter-spacing: -2.7px; }
  .hero-subtitle { margin-left: auto; margin-right: auto; }
  .hero-actions, .hero-trust { justify-content: center; }
  .hero-art { min-height: 420px; }
  .orbit-one { width: 380px; height: 300px; }
  .orbit-two { width: 450px; height: 355px; }
  .floating-chip { right: 4%; top: 13px; }
  .floating-score { left: 4%; bottom: 35px; }
  .floating-note { right: 3%; bottom: 40px; }
  .welcome-features { padding: 60px 22px; }
  .feature-grid { grid-template-columns: 1fr; max-width: 430px; }
  .feature-card { min-height: auto; }
  .welcome-bottom-cta { margin: 45px 22px; padding: 28px; align-items: flex-start; flex-direction: column; }
  .welcome-footer { padding: 0 22px 22px; flex-direction: column; }
  .auth-page { grid-template-columns: 1fr; }
  .auth-aside { display: none; }
  .auth-main { min-height: 100vh; padding: 28px 22px; }
  .sidebar { position: fixed; top: 0; bottom: 0; left: 0; width: 255px; min-height: 100vh; transform: translateX(-105%); transition: transform .22s ease; box-shadow: 15px 0 35px rgba(23,32,57,.08); }
  .sidebar.sidebar-open { transform: translateX(0); }
  .mobile-menu-button { display: inline-flex; margin-left: -8px; }
  .topbar { height: 64px; padding: 0 19px; justify-content: flex-start; }
  .breadcrumb { flex: 1; }
  .topbar-date { display: none; }
  .page-content { padding: 27px 19px 45px; }
  .page-heading { align-items: flex-start; flex-direction: column; gap: 15px; }
  .page-heading h1 { font-size: 25px; }
  .page-heading > .button { align-self: flex-start; }
  .dashboard-banner { min-height: 226px; padding: 26px 24px; }
  .banner-art { right: -65px; opacity: .75; }
  .banner-content { max-width: 63%; }
  .banner-content h2 { font-size: 24px; }
  .stats-grid { gap: 9px; }
  .stat-card { min-height: 118px; padding: 13px; }
  .stat-label { font-size: 7px; letter-spacing: .5px; }
  .stat-value { font-size: 22px; }
  .stat-foot { font-size: 8px; }
  .result-summary-card { grid-template-columns: 1fr; }
  .result-metrics { border-left: 0; border-top: 1px solid #eff0f4; padding-top: 14px; }
  .teacher-layout { grid-template-columns: 1fr; }
  .teacher-side-panel { order: -1; }
}

@media (max-width: 520px) {
  .welcome-nav { padding: 0 15px; }
  .welcome-nav .brand-name { font-size: 16px; }
  .welcome-nav .brand-mark { width: 35px; height: 35px; font-size: 21px; }
  .welcome-nav-actions .button-ghost { display: none; }
  .welcome-hero { padding: 38px 17px 42px; }
  .hero-copy h1 { font-size: 42px; }
  .hero-subtitle { font-size: 13px; }
  .hero-actions { flex-direction: column; align-items: stretch; max-width: 310px; margin: 0 auto; }
  .hero-actions .button { width: 100%; }
  .hero-trust { font-size: 8px; gap: 6px; }
  .hero-art { min-height: 360px; margin: 0 -12px; }
  .quiz-preview-card { width: 78%; padding: 18px; }
  .quiz-preview-card h3 { font-size: 14px; }
  .preview-option { min-height: 32px; font-size: 8px; }
  .floating-chip { top: 7px; right: 3%; font-size: 8px; }
  .floating-score { bottom: 20px; left: 0; padding: 9px; }
  .floating-note { bottom: 21px; font-size: 8px; right: 0; }
  .welcome-features h2 { font-size: 27px; }
  .welcome-bottom-cta { margin: 35px 15px; padding: 24px; }
  .welcome-bottom-cta h2 { font-size: 24px; }
  .page-content { padding: 24px 14px 40px; }
  .page-heading h1 { font-size: 23px; }
  .page-heading p { font-size: 10px; line-height: 1.6; }
  .dashboard-banner { min-height: 210px; padding: 22px 19px; }
  .banner-content { max-width: 78%; }
  .banner-content h2 { font-size: 21px; }
  .banner-content p { max-width: 190px; font-size: 9px; line-height: 1.5; }
  .banner-art { right: -136px; opacity: .55; }
  .stats-grid { grid-template-columns: 1fr; }
  .stat-card { min-height: 100px; }
  .stat-value { margin-top: 2px; }
  .topic-grid, .topic-grid-large { grid-template-columns: 1fr; }
  .topic-card, .topic-grid-large .topic-card { min-height: auto; }
  .topic-card p { min-height: auto; }
  .section-heading-row { align-items: flex-start; }
  .quiz-intro-strip { padding: 12px; gap: 9px; }
  .quiz-intro-strip span { font-size: 8px; line-height: 1.5; }
  .intro-strip-meta { padding-left: 9px; min-width: 45px; }
  .quiz-topline { flex-wrap: wrap; margin-bottom: 23px; }
  .quiz-topic-label { order: 3; width: 100%; }
  .quiz-timer { margin-left: auto; }
  .question-panel { padding: 25px 17px 18px; }
  .question-panel h1 { font-size: 19px; }
  .answer-list { grid-template-columns: 1fr; gap: 8px; }
  .answer-option { min-height: 54px; }
  .question-panel-footer { align-items: stretch; flex-direction: column; }
  .keyboard-hint { order: 2; }
  .quiz-controls { width: 100%; }
  .quiz-controls .button { flex: 1; }
  .quiz-bottom-note { font-size: 8px; text-align: center; }
  .result-heading h1 { font-size: 25px; }
  .result-heading p { line-height: 1.6; }
  .result-summary-card { padding: 19px 16px; }
  .result-score-side { gap: 14px; }
  .score-ring { width: 98px; height: 98px; }
  .ring-label strong { font-size: 20px; }
  .result-score-copy h2 { font-size: 15px; }
  .result-metrics > div { padding: 7px 8px; }
  .result-metrics strong { font-size: 16px; }
  .result-actions { flex-direction: column; align-items: stretch; }
  .result-actions .button { width: 100%; }
  .result-actions .text-button { justify-content: center; }
  .review-card { padding: 15px 13px; }
  .review-answer-grid { grid-template-columns: 1fr; }
  .history-overview { padding: 15px 10px; }
  .history-overview-item { padding: 2px 8px; }
  .history-overview-item span { font-size: 7px; letter-spacing: .4px; }
  .history-overview-item strong { font-size: 19px; }
  th, td { padding-left: 13px; padding-right: 13px; }
  .teacher-main-panel, .teacher-side-panel { padding: 15px; }
  .topic-select-row { align-items: flex-start; flex-direction: column; gap: 7px; }
  .topic-select-row .form-select { width: 100%; }
  .teacher-option-inputs { grid-template-columns: 1fr; }
  .topbar { padding: 0 13px; gap: 10px; }
  .breadcrumb { font-size: 9px; gap: 7px; }
  .breadcrumb strong { font-size: 9px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}

```

## `app.js`

```javascript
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

```

## `questions.json`

```json
{
  "html-css": {
    "title": "HTML & CSS",
    "description": "Build your foundation in web page structure and styling.",
    "icon": "</>",
    "color": "violet",
    "durationMinutes": 10,
    "questions": [
      {"id":"hc-01","question":"What does HTML stand for?","options":["HyperText Markup Language","HighText Machine Language","Hyper Transfer Markup Link","Home Tool Markup Language"],"answer":0,"explanation":"HTML stands for HyperText Markup Language. It defines the structure and content of web pages."},
      {"id":"hc-02","question":"Which HTML element is used for the largest heading by default?","options":["<head>","<h6>","<h1>","<header>"],"answer":2,"explanation":"The <h1> element represents the highest-level heading; <h6> is the lowest."},
      {"id":"hc-03","question":"Which attribute connects a label to a form input?","options":["name","for","class","target"],"answer":1,"explanation":"The label's for attribute should match the input element's id."},
      {"id":"hc-04","question":"Which CSS property changes the text colour?","options":["font-style","background","color","text-decoration"],"answer":2,"explanation":"The color property sets the foreground colour of an element's text."},
      {"id":"hc-05","question":"Which selector targets an element with id main?","options":[".main","#main","main()","*main"],"answer":1,"explanation":"The # symbol is used for an ID selector in CSS."},
      {"id":"hc-06","question":"What is the correct way to link an external CSS file?","options":["<style src=\"style.css\">","<css href=\"style.css\">","<link rel=\"stylesheet\" href=\"style.css\">","<script href=\"style.css\">"],"answer":2,"explanation":"A link element in the document head connects an external stylesheet."},
      {"id":"hc-07","question":"In the CSS box model, what is the space inside the border called?","options":["Margin","Padding","Outline","Gap"],"answer":1,"explanation":"Padding is the space between an element's content and its border."},
      {"id":"hc-08","question":"Which HTML element is used to create a hyperlink?","options":["<a>","<link>","<href>","<url>"],"answer":0,"explanation":"The anchor element <a> creates hyperlinks, normally using the href attribute."},
      {"id":"hc-09","question":"Which CSS layout system is designed for arranging items in one dimension?","options":["Float","Flexbox","Position only","Table layout"],"answer":1,"explanation":"Flexbox is a one-dimensional layout model for arranging items in a row or column."},
      {"id":"hc-10","question":"Which attribute provides alternative text for an image?","options":["title","src","alt","description"],"answer":2,"explanation":"The alt attribute supplies a text alternative for an image."}
    ]
  },
  "javascript": {
    "title": "JavaScript",
    "description": "Practise variables, functions, events and browser interaction.",
    "icon": "JS",
    "color": "amber",
    "durationMinutes": 10,
    "questions": [
      {"id":"js-01","question":"Which keyword declares a block-scoped variable that can be reassigned?","options":["const","let","static","define"],"answer":1,"explanation":"let declares a block-scoped variable that can be reassigned."},
      {"id":"js-02","question":"Which method selects the first element matching a CSS selector?","options":["document.querySelector()","document.getAll()","window.select()","document.css()"],"answer":0,"explanation":"document.querySelector() returns the first matching element."},
      {"id":"js-03","question":"Which symbol is used for strict equality in JavaScript?","options":["=","==","===","!==="],"answer":2,"explanation":"=== compares both value and type without type coercion."},
      {"id":"js-04","question":"Which method adds an item to the end of an array?","options":["push()","pop()","shift()","join()"],"answer":0,"explanation":"push() appends one or more items to the end of an array."},
      {"id":"js-05","question":"Which event occurs when a user clicks an element?","options":["change","submit","click","load"],"answer":2,"explanation":"The click event is dispatched when an element is activated by a pointer click."},
      {"id":"js-06","question":"What does JSON.parse() do?","options":["Converts an object to JSON text","Converts JSON text to a JavaScript value","Deletes a JSON file","Checks CSS syntax"],"answer":1,"explanation":"JSON.parse() parses a JSON string and creates the corresponding JavaScript value."},
      {"id":"js-07","question":"Which statement is used to repeat code while a condition is true?","options":["if","switch","while","return"],"answer":2,"explanation":"A while loop repeats its body while its condition evaluates to true."},
      {"id":"js-08","question":"What does addEventListener() do?","options":["Adds a CSS class","Registers an event handler","Creates an HTML file","Stops the browser"],"answer":1,"explanation":"addEventListener() attaches a function that runs when a specified event occurs."},
      {"id":"js-09","question":"Which value represents the intentional absence of an object value?","options":["0","false","null","NaN"],"answer":2,"explanation":"null is an assignment value that represents an intentional absence of an object value."},
      {"id":"js-10","question":"Which browser API can store key-value data across browser sessions?","options":["localStorage","alert()","console.log()","querySelector()"],"answer":0,"explanation":"localStorage stores string key-value pairs and persists them across browser sessions."}
    ]
  },
  "c-programming": {
    "title": "C Programming",
    "description": "Test your understanding of C basics, loops and conditions.",
    "icon": "C",
    "color": "blue",
    "durationMinutes": 10,
    "questions": [
      {"id":"c-01","question":"Which header file is commonly used for printf() and scanf()?","options":["<stdlib.h>","<stdio.h>","<math.h>","<string.h>"],"answer":1,"explanation":"stdio.h declares standard input and output functions such as printf() and scanf()."},
      {"id":"c-02","question":"Which format specifier is used to read an int with scanf()?","options":["%f","%c","%d","%s"],"answer":2,"explanation":"%d is the conversion specifier for a signed decimal integer."},
      {"id":"c-03","question":"Which operator gives the remainder after integer division?","options":["/","%","*","//"],"answer":1,"explanation":"The modulus operator % gives the remainder of integer division."},
      {"id":"c-04","question":"Which loop is guaranteed to execute its body at least once?","options":["for","while","do-while","None of these"],"answer":2,"explanation":"A do-while loop checks its condition after executing the loop body."},
      {"id":"c-05","question":"What is the index of the first element in a C array?","options":["0","1","-1","Depends on the array"],"answer":0,"explanation":"C arrays use zero-based indexing, so the first element is at index 0."},
      {"id":"c-06","question":"Which keyword immediately exits a loop?","options":["skip","stop","break","continue"],"answer":2,"explanation":"break terminates the nearest enclosing loop or switch statement."},
      {"id":"c-07","question":"What is the return type of the standard main function in modern C?","options":["void","int","char","float"],"answer":1,"explanation":"A hosted C program uses int main(void) or int main(int argc, char *argv[])."},
      {"id":"c-08","question":"Which operator checks whether two values are equal?","options":["=","==","!=","<="],"answer":1,"explanation":"== is the equality comparison operator; = is assignment."},
      {"id":"c-09","question":"Which character ends most C statements?","options":[":",".",";",","],"answer":2,"explanation":"A semicolon terminates most C statements."},
      {"id":"c-10","question":"Which function is used to find the length of a C string?","options":["size()","length()","strlen()","count()"],"answer":2,"explanation":"strlen(), declared in string.h, returns the number of characters before the null terminator."}
    ]
  },
  "computer-basics": {
    "title": "Computer Fundamentals",
    "description": "Review hardware, software, memory and computer concepts.",
    "icon": "CPU",
    "color": "mint",
    "durationMinutes": 10,
    "questions": [
      {"id":"cf-01","question":"Which component is often called the brain of the computer?","options":["Monitor","CPU","Keyboard","SSD"],"answer":1,"explanation":"The CPU executes instructions and performs core processing operations."},
      {"id":"cf-02","question":"Which memory is volatile?","options":["ROM","SSD","RAM","DVD"],"answer":2,"explanation":"RAM is volatile memory, so its contents are lost when power is removed."},
      {"id":"cf-03","question":"Which of these is an operating system?","options":["Python","Linux","HTML","Oracle SQL"],"answer":1,"explanation":"Linux is an operating system kernel used in many operating-system distributions."},
      {"id":"cf-04","question":"What is the full form of USB?","options":["Universal Serial Bus","United System Board","Uniform Storage Base","Universal System Backup"],"answer":0,"explanation":"USB stands for Universal Serial Bus, a standard for connecting devices."},
      {"id":"cf-05","question":"Which device is primarily used to input text?","options":["Printer","Speaker","Keyboard","Projector"],"answer":2,"explanation":"A keyboard is an input device used to enter text and commands."},
      {"id":"cf-06","question":"Which number system uses only 0 and 1?","options":["Decimal","Octal","Binary","Hexadecimal"],"answer":2,"explanation":"The binary number system has base 2 and uses digits 0 and 1."},
      {"id":"cf-07","question":"Which unit is commonly used to measure processor clock frequency?","options":["Bytes","Hertz","Pixels","Volts per second"],"answer":1,"explanation":"Clock frequency is measured in hertz, often gigahertz for modern processors."},
      {"id":"cf-08","question":"Which of these is an example of application software?","options":["Device driver","Web browser","BIOS firmware","Bootloader"],"answer":1,"explanation":"A web browser is application software used to access websites."},
      {"id":"cf-09","question":"What does URL stand for?","options":["Uniform Resource Locator","Universal Record Link","Unified Routing Language","User Reference Location"],"answer":0,"explanation":"URL stands for Uniform Resource Locator, the address of a resource on the web."},
      {"id":"cf-10","question":"Which storage device has no moving mechanical parts?","options":["HDD","SSD","Floppy disk","Magnetic tape"],"answer":1,"explanation":"A solid-state drive stores data in flash memory and has no spinning disk or moving read head."}
    ]
  }
}

```
