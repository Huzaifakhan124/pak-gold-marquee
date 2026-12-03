// Footer Year Auto-Update
const yearSpan = document.getElementById('year-span');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Animated Modal Helpers
function animateModalOpen(el) {
    if (!el) return;
    el.classList.remove('hidden', 'is-closing');
    el.style.display = '';
    void el.offsetWidth;
    el.classList.add('is-open');
}

function animateModalClose(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.classList.add('is-closing');
    setTimeout(() => {
        el.classList.remove('is-closing');
        el.classList.add('hidden');
    }, 240);
}

// Site Visit Popup Logic
const welcomePopup = document.getElementById('welcome-popup');
const continueSiteBtn = document.getElementById('continue-site-btn');

if (continueSiteBtn && welcomePopup) {
    continueSiteBtn.addEventListener('click', () => {
        animateModalClose(welcomePopup);
    });
}

// Reliable Image Fallback if any photo fails to load
function handleImageFallback(imgEl) {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80';
}

// Light / Dark Theme Switcher
const htmlDoc = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeBtnMobile = document.getElementById('theme-toggle-mobile');
const themeIcon = document.getElementById('theme-icon');
const themeIconMobile = document.getElementById('theme-icon-mobile');
const themeLabel = document.getElementById('theme-label');

function applyTheme(isDark) {
    if (isDark) {
        htmlDoc.classList.add('dark-mode');
        htmlDoc.classList.remove('light-mode');
        if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-sm text-amber-400';
        if (themeIconMobile) themeIconMobile.className = 'fa-solid fa-sun text-base text-amber-400';
        if (themeLabel) themeLabel.textContent = 'Light Mode';
    } else {
        htmlDoc.classList.add('light-mode');
        htmlDoc.classList.remove('dark-mode');
        if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-sm text-amber-700';
        if (themeIconMobile) themeIconMobile.className = 'fa-solid fa-moon text-base text-amber-700';
        if (themeLabel) themeLabel.textContent = 'Dark Mode';
    }
}

function handleThemeToggle() {
    const currentlyDark = htmlDoc.classList.contains('dark-mode');
    applyTheme(!currentlyDark);
}

if (themeBtn) themeBtn.addEventListener('click', handleThemeToggle);
if (themeBtnMobile) themeBtnMobile.addEventListener('click', handleThemeToggle);

// Active Nav Link Highlight on Click
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((item) => item.classList.remove('active-nav'));
        link.classList.add('active-nav');
    });
});

// Mobile Drawer Menu
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

// Gallery Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedFilter = btn.getAttribute('data-filter');
        galleryItems.forEach((item) => {
            if (selectedFilter === 'all' || item.classList.contains(selectedFilter)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Package Estimator Calculator (3 Categories: PKR 1,100 to 3,800)
const guestsInput = document.getElementById('calc-guests');
const guestsValDisplay = document.getElementById('calc-guests-val');
const totalDisplay = document.getElementById('calc-total');
const rateDisplay = document.getElementById('rate-display');
const pkgRadios = document.querySelectorAll('input[name="calc-pkg"]');

const packageRates = {
    silver: 1100,
    gold: 2200,
    platinum: 3800
};

function calculateEstimate() {
    if (!guestsInput || !guestsValDisplay || !totalDisplay) return;
    const guests = parseInt(guestsInput.value, 10) || 300;
    guestsValDisplay.textContent = `${guests} Guests`;

    let selectedPkg = 'silver';
    pkgRadios.forEach((radio) => {
        const parentLabel = radio.closest('label');
        if (radio.checked) {
            selectedPkg = radio.value;
            parentLabel.classList.add('is-selected');
        } else {
            parentLabel.classList.remove('is-selected');
        }
    });

    const rate = packageRates[selectedPkg] || 1100;
    const total = guests * rate;
    totalDisplay.textContent = `PKR ${total.toLocaleString()}`;
    if (rateDisplay) rateDisplay.textContent = `PKR ${rate.toLocaleString()}`;
}

if (guestsInput) guestsInput.addEventListener('input', calculateEstimate);
pkgRadios.forEach((radio) => radio.addEventListener('change', calculateEstimate));
calculateEstimate();

const calcReserveBtn = document.getElementById('calc-reserve-btn');
if (calcReserveBtn) {
    calcReserveBtn.addEventListener('click', () => {
        const bookGuests = document.getElementById('book-guests');
        if (bookGuests && guestsInput) bookGuests.value = guestsInput.value;
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
}

// Modal Controls
const modal = document.getElementById('modal-overlay');
const modalMsg = document.getElementById('modal-msg');
const modalClose = document.getElementById('modal-close');

function openModal(message) {
    if (modalMsg) modalMsg.textContent = message;
    animateModalOpen(modal);
}

if (modalClose && modal) {
    modalClose.addEventListener('click', () => animateModalClose(modal));
    modal.addEventListener('click', (event) => {
        if (event.target === modal) animateModalClose(modal);
    });
}

// Supabase Config
const SUPABASE_URL = 'https://gvfzacehttnjfytffonm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YV-NY5XkGj5KtY5fY1LZ5g_BD4C_X_D';

function getSupabaseClientConfig(preferMode = 'return=representation') {
    const cleanUrl = SUPABASE_URL.trim().replace(/\/+$/, '');
    const cleanKey = SUPABASE_ANON_KEY.trim();

    const headers = {
        apikey: cleanKey,
        'Content-Type': 'application/json',
        Prefer: preferMode
    };

    if (cleanKey.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${cleanKey}`;
    }

    return { cleanUrl, headers };
}

// Booking Form Submission -> Saves to Supabase & Opens WhatsApp (03026259676)
async function saveBookingToSupabase(bookingPayload) {
    const { cleanUrl, headers } = getSupabaseClientConfig('return=minimal');

    const res = await fetch(`${cleanUrl}/rest/v1/bookings`, {
        method: 'POST',
        headers,
        body: JSON.stringify(bookingPayload)
    });

    if (!res.ok) {
        const errText = await res.text().catch(() => '');
        return { ok: false, reason: errText || `HTTP ${res.status}` };
    }

    return { ok: true };
}

const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const full_name = document.getElementById('book-name').value.trim();
        const phone = document.getElementById('book-phone').value.trim();
        const event_date = document.getElementById('book-date').value;
        const event_type = document.getElementById('book-type').value;
        const guests = parseInt(document.getElementById('book-guests').value, 10) || 0;
        const time_slot = document.getElementById('book-slot').value;
        const notes = document.getElementById('book-notes').value.trim();

        const messageText =
`*NEW EVENT RESERVATION INQUIRY - PAK GOLD MARQUEE*

*Full Name:* ${full_name}
*Phone / WhatsApp:* ${phone}
*Event Function:* ${event_type}
*Event Date:* ${event_date}
*Shift / Slot:* ${time_slot}
*Expected Guests:* ${guests}
*Special Notes:* ${notes ? notes : 'None'}`;

        const targetWhatsAppUrl = `https://wa.me/923026259676?text=${encodeURIComponent(messageText)}`;

        let dbResult = { ok: false, reason: 'skipped' };
        try {
            dbResult = await saveBookingToSupabase({
                full_name,
                phone,
                event_date,
                event_type,
                guests,
                time_slot,
                notes: notes || null
            });
        } catch (err) {
            dbResult = { ok: false, reason: err && err.message ? err.message : 'network_error' };
        }

        const statusNote = dbResult.ok
            ? 'THANKU FOR RESERVATION REQUEST WAIT WHATSAPP HAS BEEN OPEN FOR SENDING YOUR REQUEST...'
            : ` (DB note: ${dbResult.reason}).`;

        openModal(`Shukriya ${full_name}! ${statusNote}`);

        setTimeout(() => {
            window.open(targetWhatsAppUrl, '_blank', 'noopener,noreferrer');
        }, 1200);

        bookingForm.reset();
        calculateEstimate();
    });
}

// Persistent Customer Reviews with Supabase
const openRevBtn = document.getElementById('open-review-modal');
const revModal = document.getElementById('review-modal-overlay');
const revCloseBtn = document.getElementById('review-modal-close');
const revForm = document.getElementById('review-form');
const reviewsContainer = document.getElementById('reviews-container');

const fallbackReviews = [
    {
        name: 'Tariq Mehmood',
        city: 'Jauharabad',
        review_text: 'Pak Gold Marquee par hum ne Barat organize ki thi. Stage decor aur catering dono boht zabardast the.'
    },
    {
        name: 'Malik Imran',
        city: 'Khushab',
        review_text: 'AC cooling, power generator backup aur parking ka intezam boht aala tha. Walima function kafi shandar raha.'
    },
    {
        name: 'Usman Awan',
        city: 'Jauharabad',
        review_text: 'Platinum tier package lia tha, khana boht tasty tha aur stage lightings ne sab mehmanon ko impress kia.'
    }
];

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderReviewCards(reviewsList) {
    if (!reviewsContainer) return;
    reviewsContainer.innerHTML = '';

    const listToShow = Array.isArray(reviewsList) && reviewsList.length > 0
        ? reviewsList
        : fallbackReviews;

    listToShow.forEach((rev) => {
        const card = document.createElement('div');
        card.className = 'review-card theme-bg-card p-6 rounded-2xl border theme-border shadow-sm transition';
        card.innerHTML = `
            <div class="flex text-amber-400 text-xs mb-3">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
            </div>
            <p class="text-xs theme-text-muted italic mb-4">"${escapeHtml(rev.review_text)}"</p>
            <h4 class="font-bold text-sm">${escapeHtml(rev.name)}</h4>
            <span class="text-[10px] text-gold uppercase">${escapeHtml(rev.city)}</span>
        `;
        reviewsContainer.appendChild(card);
    });
}

async function fetchReviewsFromSupabase() {
    const { cleanUrl, headers } = getSupabaseClientConfig('return=representation');

    try {
        const res = await fetch(
            `${cleanUrl}/rest/v1/reviews?select=id,name,city,review_text,created_at&order=created_at.desc`,
            { headers }
        );

        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        renderReviewCards(data);
    } catch (_) {
        renderReviewCards(fallbackReviews);
    }
}

async function saveReviewToSupabase(reviewData) {
    const { cleanUrl, headers } = getSupabaseClientConfig('return=representation');

    const res = await fetch(`${cleanUrl}/rest/v1/reviews`, {
        method: 'POST',
        headers,
        body: JSON.stringify(reviewData)
    });

    if (!res.ok) {
        const details = await res.text().catch(() => '');
        throw new Error(details || `HTTP ${res.status}`);
    }
}

fetchReviewsFromSupabase();

if (openRevBtn && revModal) {
    openRevBtn.addEventListener('click', () => animateModalOpen(revModal));
}
if (revCloseBtn && revModal) {
    revCloseBtn.addEventListener('click', () => animateModalClose(revModal));
}
if (revModal) {
    revModal.addEventListener('click', (event) => {
        if (event.target === revModal) animateModalClose(revModal);
    });
}

if (revForm) {
    revForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('rev-name').value.trim();
        const city = document.getElementById('rev-city').value.trim();
        const review_text = document.getElementById('rev-text').value.trim();

        try {
            await saveReviewToSupabase({ name, city, review_text });
            await fetchReviewsFromSupabase();
            animateModalClose(revModal);
            revForm.reset();
            openModal(`Thank you, ${name}! Your review has been published on Pak Gold Marquee.`);
        } catch (err) {
            const reason = err && err.message ? err.message : 'Unknown error';
            openModal(`Review save nahi ho saka (${reason}). Supabase table aur policy check karein.`);
        }
    });
}

// WhatsApp Links Configuration
const whatsappMsg = encodeURIComponent('Hello Pak Gold Marquee, I want to check hall availability and packages.');
const whatsappUrl = `https://wa.me/923026259676?text=${whatsappMsg}`;

const waBtn = document.getElementById('whatsapp-btn');
const waFloatBtn = document.getElementById('whatsapp-float-btn');

if (waBtn) waBtn.href = whatsappUrl;
if (waFloatBtn) waFloatBtn.href = whatsappUrl;