/* ============================================================
   The Self Learner - Homepage Application Logic (v2.0)
   File: js/app.js
   Connects to: js/data-pdfs.js, js/data-questions.js,
                js/mistakes-engine.js, js/mastery-map.js
   ============================================================ */

// Global App State
let activeCategory = 'All';
let selectedPdf = null;
let activeTrack = 'Class 12';
let authMode = 'login';

const iconLibrary = window.lucide || { createIcons: () => {} };

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('tsl-theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    }
    iconLibrary.createIcons();
    updateHeroStats();
    renderPDFs(window.pdfData || []);
    renderRoadmap();
    checkAuthStatus();
});

// Populate live counts from our Single Source of Truth data files
function updateHeroStats() {
    const qCountEl = document.getElementById('statQuestionCount');
    const pCountEl = document.getElementById('statPdfCount');
    const mCountEl = document.getElementById('statMistakeCount');
    const tourMistakeEl = document.getElementById('tourMistakeBadge');

    if (qCountEl && window.questionBank) {
        qCountEl.textContent = `${window.questionBank.length}+`;
    }
    if (pCountEl && window.pdfData) {
        pCountEl.textContent = `${window.pdfData.length}+`;
    }
    if (window.MistakesEngine) {
        const mistakes = window.MistakesEngine.getMistakeQuestions().length;
        if (mCountEl) mCountEl.textContent = mistakes;
        if (tourMistakeEl) tourMistakeEl.textContent = mistakes > 0 ? `${mistakes} to fix` : 'All clear!';
    }
}

// Render Chronological Roadmap Sidebar & Timeline
function renderRoadmap() {
    const data = window.roadmapData || {};
    const sidebar = document.getElementById('roadmapSidebar');
    const timeline = document.getElementById('roadmapTimeline');
    const titleEl = document.getElementById('roadmapTitle');
    const subtitleEl = document.getElementById('roadmapSubtitle');
    const badgeEl = document.getElementById('roadmapBadge');

    if (!sidebar || !timeline || !Object.keys(data).length) return;
    if (!data[activeTrack]) activeTrack = Object.keys(data)[0];

    sidebar.innerHTML = '';
    Object.keys(data).forEach(trackKey => {
        const isActive = trackKey === activeTrack;
        const btn = document.createElement('button');
        btn.onclick = () => {
            activeTrack = trackKey;
            renderRoadmap();
        };
        btn.className = `whitespace-nowrap md:w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-2 ${
            isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/60'
        }`;
        btn.innerHTML = `
            <span>${trackKey}</span>
            <span class="hidden md:inline text-[10px] px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}">${data[trackKey].modules.length}</span>
        `;
        sidebar.appendChild(btn);
    });

    const current = data[activeTrack];
    titleEl.textContent = current.title;
    subtitleEl.textContent = current.subtitle;
    badgeEl.textContent = `${current.modules.length} Modules`;

    timeline.innerHTML = '';
    current.modules.forEach((mod, idx) => {
        const item = document.createElement('div');
        item.className = "relative";
        item.innerHTML = `
            <span class="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-white dark:ring-slate-900">
                ${idx + 1}
            </span>
            <div class="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 hover:border-brand-400 transition-all">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">${mod.week}</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">${mod.subject}</span>
                </div>
                <h5 class="font-bold text-sm sm:text-base">${mod.title}</h5>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${mod.desc}</p>
                <div class="mt-3 flex flex-wrap items-center gap-4">
                    <button onclick="openDownloadModal(${mod.pdfId})" class="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline">
                        <i data-lucide="download-cloud" class="w-3.5 h-3.5"></i>
                        Open PDF Note
                    </button>
                    <a href="pages/question-bank.html?subject=${encodeURIComponent(mod.subject)}" class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                        <i data-lucide="help-circle" class="w-3.5 h-3.5"></i>
                        Practice PYQs
                    </a>
                </div>
            </div>
        `;
        timeline.appendChild(item);
    });

    iconLibrary.createIcons();
}

// Render PDF Cards
function renderPDFs(list) {
    const grid = document.getElementById('pdfGrid');
    const emptyState = document.getElementById('emptyState');
    const pdfCount = document.getElementById('pdfCount');
    if (!grid) return;

    pdfCount.textContent = list.length;
    grid.innerHTML = '';

    if (list.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    list.forEach(pdf => {
        const card = document.createElement('div');
        card.className = "pdf-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-400 hover:shadow-lg hover:-translate-y-0.5 transition-all group";
        card.innerHTML = `
            <div>
                <div class="flex items-start justify-between gap-2 mb-3">
                    <span class="px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-[11px] font-bold">
                        ${pdf.subject}
                    </span>
                    <span class="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                        ${pdf.tag}
                    </span>
                </div>
                <h4 class="font-bold text-base leading-snug line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    ${pdf.title}
                </h4>
                <div class="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500 dark:text-slate-400">
                    <span class="flex items-center gap-1"><i data-lucide="file" class="w-3.5 h-3.5"></i> ${pdf.pages}</span>
                    <span>${pdf.size}</span>
                    <span class="flex items-center gap-1"><i data-lucide="download" class="w-3 h-3"></i> ${pdf.downloads}</span>
                </div>
            </div>
            <button onclick="openDownloadModal(${pdf.id})" class="mt-5 w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm">
                <i data-lucide="file-down" class="w-4 h-4"></i>
                Open PDF
            </button>
        `;
        grid.appendChild(card);
    });

    iconLibrary.createIcons();
}

// Category Filter Logic
function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => {
        const label = btn.textContent.trim();
        const isMatch = (category === 'All' && label.includes('All')) || label === category || (category === 'Previous Papers' && label === 'PYQs');
        btn.className = isMatch
            ? "category-btn active whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition-all"
            : "category-btn whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-400 transition-all";
    });
    filterPDFs();
}

// Search & Filter
function filterPDFs() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const clearButton = document.getElementById('clearSearch');
    if (clearButton) clearButton.classList.toggle('hidden', !query);
    const list = window.pdfData || [];
    const filtered = list.filter(pdf => {
        const matchesCat = activeCategory === 'All' || pdf.subject === activeCategory;
        const matchesQuery = pdf.title.toLowerCase().includes(query) || pdf.subject.toLowerCase().includes(query) || (pdf.classLevel || '').toLowerCase().includes(query);
        return matchesCat && matchesQuery;
    });
    renderPDFs(filtered);
}

function clearSearch() {
    const input = document.getElementById('searchInput');
    input.value = '';
    input.focus();
    filterPDFs();
}

function toggleMobileMenu(forceClose = false) {
    const menu = document.getElementById('mobileMenu');
    const button = document.getElementById('mobileMenuButton');
    const shouldClose = forceClose || !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', shouldClose);
    button.setAttribute('aria-expanded', String(!shouldClose));
}

// Open PDF Modal
function openDownloadModal(id) {
    selectedPdf = (window.pdfData || []).find(p => p.id === id);
    if (!selectedPdf) return;

    document.getElementById('modalPdfTitle').textContent = selectedPdf.title;
    document.getElementById('modalPdfMeta').textContent = `${selectedPdf.subject} • ${selectedPdf.pages} • ${selectedPdf.size}`;

    const modal = document.getElementById('downloadModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    iconLibrary.createIcons();
}

function closeDownloadModal() {
    const modal = document.getElementById('downloadModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function triggerActualDownload() {
    if (!selectedPdf) return;
    window.open(selectedPdf.url, '_blank');
    showToast(`Opening "${selectedPdf.title}"!`);
    closeDownloadModal();
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeDownloadModal();
    closeAuthModal();
});

// Dark Mode Toggle
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('tsl-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}

// Flask Backend Authentication (Login / Register / Logout)
function openAuthModal(mode = 'login') {
    const modal = document.getElementById('authModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    switchAuthTab(mode);
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.getElementById('authError').classList.add('hidden');
}

function switchAuthTab(mode) {
    authMode = mode;
    const isLogin = mode === 'login';
    document.getElementById('nameField').classList.toggle('hidden', isLogin);
    document.getElementById('authName').required = !isLogin;
    document.getElementById('authTitle').textContent = isLogin ? 'Student Login' : 'Create Account';
    document.getElementById('authSubtitle').textContent = isLogin ? 'Sign in to sync your mastery map & mistakes' : 'Join for free PDFs, mocks & progress tracking';
    document.getElementById('authSubmitBtn').textContent = isLogin ? 'Login to Portal' : 'Create Free Account';
    document.getElementById('authError').classList.add('hidden');

    document.getElementById('tabLogin').className = isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition-all'
        : 'py-2 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 transition-all';
    document.getElementById('tabRegister').className = !isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition-all'
        : 'py-2 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 transition-all';
}

async function submitAuthForm(e) {
    e.preventDefault();
    const errEl = document.getElementById('authError');
    errEl.classList.add('hidden');

    const endpoint = authMode === 'login' ? '/api/login' : '/api/register';
    const payload = {
        email: document.getElementById('authEmail').value.trim(),
        password: document.getElementById('authPassword').value
    };
    if (authMode === 'register') {
        payload.name = document.getElementById('authName').value.trim();
    }

    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (!res.ok) {
            errEl.textContent = data.error || 'Authentication failed.';
            errEl.classList.remove('hidden');
            return;
        }

        if (authMode === 'register') {
            showToast('Account created! Please log in.');
            switchAuthTab('login');
        } else {
            showToast(`Welcome back, ${data.user.name}!`);
            closeAuthModal();
            updateAuthUI(data.user);
        }
    } catch (err) {
        errEl.textContent = 'Backend not reachable. Run "python app.py" for login (all quizzes still work offline!).';
        errEl.classList.remove('hidden');
    }
}

async function checkAuthStatus() {
    if (!window.location.protocol.startsWith('http')) return;
    try {
        const res = await fetch('/api/me');
        if (!res.ok) return;
        const data = await res.json();
        if (data.authenticated && data.user) {
            updateAuthUI(data.user);
        }
    } catch (err) {
        // Static preview mode (GitHub Pages)
    }
}

async function logoutUser() {
    try {
        await fetch('/api/logout', { method: 'POST' });
        updateAuthUI(null);
        showToast('Logged out successfully.');
    } catch (err) {
        showToast('Could not log out.');
    }
}

function updateAuthUI(user) {
    const area = document.getElementById('authArea');
    if (!area) return;

    if (user) {
        area.innerHTML = `
            <span class="hidden sm:inline text-xs font-semibold text-slate-700 dark:text-slate-200 px-2">Hi, ${user.name}</span>
            <button onclick="logoutUser()" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Logout
            </button>
        `;
    } else {
        area.innerHTML = `
            <button onclick="openAuthModal('login')" class="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-sm">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Login</span>
            </button>
        `;
    }
    iconLibrary.createIcons();
}

// Toast Notification Helper
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3500);
}