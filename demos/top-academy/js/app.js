// Top Academy Sports - Booking Portal Application
// Interactive Reservation Engine with Purple & Gold Visual Identity & Realtime Database Sync

const CONFIG = {
  academyName: "أكاديمية ومدينة توب الرياضية",
  receptionPhone: "000000000000", // Syrian WhatsApp international format
  displayPhone: "0900 000 000",
  shamCashAccount: "0000-000-000 (DEMO)",
  shamCashHolder: "أكاديمية توب الرياضية - الحساب المعتمد",
  currency: "ل.س",
  locationCoords: "دمشق، سوريا (نسخة عرض)",
  locationAddress: "دمشق، سوريا (نسخة عرض)",
  syncIntervalMs: 120000 // 2 minutes auto-refresh interval
};

const COURTS = [
  {
    id: "football_roofed",
    dbType: "FOOTBALL_ROOFED",
    name: "ملعب كرة القدم (1) - مسقوف",
    badge: "ملعب مسقوف مجهز",
    category: "FOOTBALL",
    hourlyRate: 0,
    capacity: "14 - 16 لاعب",
    surface: "عشب صناعي مجهز ومصان دورياً",
    specs: [
      "ملاعب مدعمة بأفضل التجهيزات وسقف للحماية من العوامل الجوية",
      "نشاطات وتدريبات احترافية للأكاديمية بإشراف مدربين معتمدين",
      "تنظيم بطولات ودوريات كروية بشكل منتظم لكافة الأعمار",
      "إنارة ليلية ممتازة وغرف تبديل ومرافق متكاملة"
    ],
    icon: `<svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/><path stroke-width="2" d="M12 2a14.5 14.5 0 000 20M2 12a14.5 14.5 0 0020 0"/></svg>`
  },
  {
    id: "football_open",
    dbType: "FOOTBALL_OPEN",
    name: "ملعب كرة القدم (2) - مكشوف",
    badge: "ملعب مكشوف مجهز",
    category: "FOOTBALL",
    hourlyRate: 0,
    capacity: "14 - 16 لاعب",
    surface: "عشب صناعي مجهز ومناسب للمباريات الحماسية",
    specs: [
      "أرضية معشبة واسعة مدعمة بأفضل الشباك والتجهيزات الرياضية",
      "حصص تدريبية وأكاديميات تطوير مهارات بإشراف كباتن مرخصين",
      "إقامة دوريات تنافسية ومباريات ودية بشكل مستمر",
      "إنارة كاشفة ليلية وأجواء رياضية تفاعلية رائعة"
    ],
    icon: `<svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/></svg>`
  },
  {
    id: "basketball",
    dbType: "BASKETBALL",
    name: "ملعب كرة السلة",
    badge: "ملعب تدريب وبطولات",
    category: "BASKETBALL",
    hourlyRate: 0,
    capacity: "10 - 12 لاعب",
    surface: "أرضية حجرية مجهزة ومخططة بمقاييس رسمية",
    specs: [
      "أرضية حجرية صلبة وشواخص سلة مجهزة بأفضل المعايير",
      "برامج تدريبية ونشاطات رياضية تحت إشراف مدربين معتمدين",
      "تنظيم دوريات وبطولات كرة سلة بشكل دوري ومنتظم",
      "إنارة ليلية قوية وبيئة رياضية تفاعلية للتمارين والمنافسات"
    ],
    icon: `<svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/><path stroke-width="2" d="M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93M2 12h20M12 2v20"/></svg>`
  },
  {
    id: "padel",
    dbType: "PADEL",
    name: "ملعب البادل (Padel)",
    badge: "ملعب مجهز بشباك محيطة",
    category: "PADEL",
    hourlyRate: 0,
    capacity: "4 لاعبين (مباراة زوجية)",
    surface: "أرضية حجرية مجهزة مع شباك حماية دائرية",
    specs: [
      "ملعب مدعم بأفضل التجهيزات مع شباك حماية محيطية على كامل الدائر",
      "تدريبات وأنشطة لتطوير مهارات اللعبة بإشراف مدربين متخصصين",
      "إقامة دوريات وتحديات بادل تنافسية بشكل مستمر بالأكاديمية",
      "إنارة ليلية ممتازة لتجربة لعب حماسية بأي وقت"
    ],
    icon: `<svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  }
];

// Time Slot Definitions
const ALL_HOURS = [
  { start: "08:00", end: "09:00", label: "08:00 - 09:00 ص", period: "morning", prime: false },
  { start: "09:00", end: "10:00", label: "09:00 - 10:00 ص", period: "morning", prime: false },
  { start: "10:00", end: "11:00", label: "10:00 - 11:00 ص", period: "morning", prime: false },
  { start: "11:00", end: "12:00", label: "11:00 - 12:00 ص", period: "morning", prime: false },
  { start: "12:00", end: "13:00", label: "12:00 - 01:00 م", period: "afternoon", prime: false },
  { start: "13:00", end: "14:00", label: "01:00 - 02:00 م", period: "afternoon", prime: false },
  { start: "14:00", end: "15:00", label: "02:00 - 03:00 م", period: "afternoon", prime: false },
  { start: "15:00", end: "16:00", label: "03:00 - 04:00 م", period: "afternoon", prime: false },
  { start: "16:00", end: "17:00", label: "04:00 - 05:00 م", period: "evening", prime: false },
  { start: "17:00", end: "18:00", label: "05:00 - 06:00 م", period: "evening", prime: true },
  { start: "18:00", end: "19:00", label: "06:00 - 07:00 م", period: "evening", prime: true },
  { start: "19:00", end: "20:00", label: "07:00 - 08:00 م", period: "evening", prime: true },
  { start: "20:00", end: "21:00", label: "08:00 - 09:00 م", period: "night", prime: true },
  { start: "21:00", end: "22:00", label: "09:00 - 10:00 م", period: "night", prime: true },
  { start: "22:00", end: "23:00", label: "10:00 - 11:00 م", period: "night", prime: true },
  { start: "23:00", end: "00:00", label: "11:00 - 12:00 ل", period: "night", prime: true },
  { start: "00:00", end: "01:00", label: "12:00 - 01:00 ص", period: "night", prime: false },
  { start: "01:00", end: "02:00", label: "01:00 - 02:00 ص", period: "night", prime: false }
];

// Damascus Time Helper: Always returns accurate current time in Damascus (UTC+3)
function getDamascusTime() {
  try {
    const s = new Date().toLocaleString("en-US", { timeZone: "Asia/Damascus" });
    return new Date(s);
  } catch (e) {
    return new Date();
  }
}

// Format Date YYYY-MM-DD in Damascus
function getDamascusDateStr(d = getDamascusTime()) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Check if a specific slot is in the past
function isSlotInPast(slotStart, selectedDateStr) {
  const damascusNow = getDamascusTime();
  const todayStr = getDamascusDateStr(damascusNow);

  // If date is before today, all slots are in the past
  if (selectedDateStr < todayStr) return true;
  // If date is in the future, no slots are in the past
  if (selectedDateStr > todayStr) return false;

  // Selected date is today:
  const [slotH] = slotStart.split(':').map(Number);
  const nowH = damascusNow.getHours();

  // In Top Academy's business schedule:
  // 08:00 - 23:00 map to 8 - 23
  // 00:00 - 01:00 map to 24, 01:00 - 02:00 map to 25
  const slotBizH = slotH < 6 ? slotH + 24 : slotH;
  const nowBizH = nowH < 6 ? nowH + 24 : nowH;

  // If the hour has already ended or is currently in progress:
  // Once the hour has started, it cannot be booked
  if (slotBizH <= nowBizH) return true;

  return false;
}

// App State
const state = {
  selectedCourt: COURTS[0],
  selectedDate: getDamascusDateStr(),
  selectedSlots: [],
  occupiedSlots: [], // Live fetched from PostgreSQL
  showPastSlots: false, // Default is false: display only remaining times for today
  customer: {
    name: "",
    phone: "",
    notes: "",
    paymentMethod: "SHAMCASH"
  },
  bookingId: "",
  lastSyncTime: null,
  isSyncing: false
};

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  // Guarantee scroll to top on every fresh load
  window.scrollTo(0, 0);

  // Initialize AOS (Animate on Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
    });
  }

  renderCourtsShowcase();
  renderCalendarDays();
  renderCourtSelector();
  setupEventListeners();
  updateBookingSummary();
  
  // Initial DB Availability Fetch & Start 2-Minute Sync Timer
  fetchRealtimeAvailability();
  setInterval(fetchRealtimeAvailability, CONFIG.syncIntervalMs);

  // 1-Minute Live Check to Expire Past Slots Hourly in Real-Time
  setInterval(checkHourlyExpiry, 60000);
});

// Force instant top scroll after full window load
window.addEventListener('load', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

// Mobile Navigation Drawer Toggle (iPhone & Android)
function toggleMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  const hamburger = document.getElementById("hamburgerIcon");
  const closeIcon = document.getElementById("closeMenuIcon");
  if (!drawer) return;

  const isHidden = drawer.classList.contains("hidden");
  if (isHidden) {
    drawer.classList.remove("hidden");
    if (hamburger) hamburger.classList.add("hidden");
    if (closeIcon) closeIcon.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.add("hidden");
    if (hamburger) hamburger.classList.remove("hidden");
    if (closeIcon) closeIcon.classList.add("hidden");
    document.body.style.overflow = "auto";
  }
}

// Real-time Availability Sync from PostgreSQL via Secure Server Proxy
async function fetchRealtimeAvailability() {
  state.isSyncing = true;
  updateSyncBadge();

  try {
    const url = `/api/availability?court=${encodeURIComponent(state.selectedCourt.dbType)}&date=${encodeURIComponent(state.selectedDate)}`;
    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      if (data.status === "success") {
        state.occupiedSlots = data.occupied_slots || [];
        
        // If DB has custom realistic rate, use it
        if (data.hourly_rate && data.hourly_rate > 1000 && data.hourly_rate < 2000000) {
          state.selectedCourt.hourlyRate = data.hourly_rate;
        }

        // Remove any occupied slot from user selection if already picked
        state.selectedSlots = state.selectedSlots.filter(s => !state.occupiedSlots.includes(s));
      }
    }
  } catch (err) {
    console.warn("Availability sync notice:", err);
  } finally {
    state.isSyncing = false;
    state.lastSyncTime = new Date();
    renderTimeSlots();
    updateBookingSummary();
    updateSyncBadge();

    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  }
}

// Update UI Badge showing live sync status
function updateSyncBadge() {
  const badge = document.getElementById("dbSyncStatusBadge");
  if (!badge) return;

  if (state.isSyncing) {
    badge.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-brand-gold animate-ping"></span>
      <span class="text-brand-gold font-bold text-xs">جاري المزامنة اللحظية مع قاعدة البيانات...</span>
    `;
  } else if (state.lastSyncTime) {
    const timeStr = state.lastSyncTime.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    badge.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse"></span>
      <span class="text-brand-gold font-bold text-xs">متزامن لحظياً مع قاعدة البيانات (تحديث كل دقيقتين) - آخر تدقيق: ${timeStr}</span>
    `;
  }
}

// Render Court Showcase Cards in Marketing Section
function renderCourtsShowcase() {
  const container = document.getElementById("courtsShowcaseGrid");
  if (!container) return;

  container.innerHTML = COURTS.map((c, idx) => `
    <div class="glass-panel rounded-3xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between border border-brand-purple/20 hover:border-brand-gold/60 hover:-translate-y-2 transition-all duration-300 group" data-aos="fade-up" data-aos-delay="${(idx + 1) * 100}">
      <div class="absolute -top-12 -left-12 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-gold/20 transition-all"></div>
      
      <div>
        <div class="flex items-center justify-between mb-5">
          <div class="p-3 bg-brand-purple/20 rounded-2xl border border-brand-purple/30 group-hover:scale-110 transition-transform">
            ${c.icon}
          </div>
          <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
            ${c.badge}
          </span>
        </div>
        
        <h3 class="text-xl font-black text-white mb-2 group-hover:text-brand-gold transition-colors">${c.name}</h3>
        <p class="text-xs text-gray-400 mb-5 leading-relaxed">${c.surface}</p>
        
        <div class="space-y-2.5 mb-6 pt-4 border-t border-brand-purple/15">
          ${c.specs.map(s => `
            <div class="flex items-center gap-2.5 text-xs text-gray-300">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0"></span>
              <span>${s}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="pt-5 border-t border-brand-purple/20">
        <div class="flex items-baseline justify-between mb-4">
          <span class="text-xs text-gray-400 font-bold">السعر الساعي:</span>
          <div>
            <span class="text-2xl font-black text-brand-gold font-latin">${c.hourlyRate.toLocaleString()}</span>
            <span class="text-xs text-gray-400 mr-1">${CONFIG.currency} / ساعة</span>
          </div>
        </div>
        <button type="button" onclick="pickCourtAndScroll('${c.id}')" class="w-full py-3.5 px-4 rounded-xl font-black text-xs bg-gradient-to-r from-brand-purple to-brand-purpleLight hover:from-brand-purpleLight hover:to-brand-purple text-white shadow-lg shadow-brand-purple/30 transition-all hover:scale-105 flex items-center justify-center gap-2">
          <span>احجز في هذا الملعب</span>
          <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </button>
      </div>
    </div>
  `).join('');
}

// Render Date Carousel Buttons
function renderCalendarDays() {
  const container = document.getElementById("calendarDaysContainer");
  if (!container) return;

  const daysArabic = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const monthsArabic = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  let html = "";
  const damascusNow = getDamascusTime();

  for (let i = 0; i < 14; i++) {
    const d = new Date(damascusNow);
    d.setDate(damascusNow.getDate() + i);
    const dateStr = getDamascusDateStr(d);
    const dayName = i === 0 ? "اليوم" : (i === 1 ? "غداً" : daysArabic[d.getDay()]);
    const dayNum = d.getDate();
    const monthName = monthsArabic[d.getMonth()];
    const isActive = dateStr === state.selectedDate ? "active" : "";

    html += `
      <button type="button" onclick="selectDate('${dateStr}')" class="cal-day-btn ${isActive} shrink-0 px-4 py-3.5 rounded-2xl glass-panel text-center min-w-[85px] border border-brand-purple/20 hover:border-brand-gold/60 transition-all cursor-pointer">
        <div class="text-[11px] font-bold ${isActive ? 'text-brand-dark' : 'text-brand-gold'} mb-1">${dayName}</div>
        <div class="text-xl font-black font-latin">${dayNum}</div>
        <div class="text-[10px] ${isActive ? 'text-brand-dark/80 font-bold' : 'text-gray-400'} mt-0.5">${monthName}</div>
      </button>
    `;
  }

  container.innerHTML = html;

  // Set min date on customDatePicker to today
  const customInput = document.getElementById("customDatePicker");
  if (customInput) {
    customInput.min = getDamascusDateStr(damascusNow);
    if (!customInput.value) {
      customInput.value = state.selectedDate;
    }
  }
}

// Render Court Selector Radio Options
function renderCourtSelector() {
  const container = document.getElementById("courtSelectorOptions");
  if (!container) return;

  container.innerHTML = COURTS.map(c => `
    <button type="button" onclick="selectCourt('${c.id}')" class="p-4 rounded-2xl border text-right transition-all flex items-center justify-between cursor-pointer ${state.selectedCourt.id === c.id ? 'bg-brand-purpleDark/50 border-brand-gold ring-2 ring-brand-gold/30 shadow-lg shadow-brand-gold/10' : 'bg-brand-darkCard/60 border-brand-purple/20 hover:border-brand-gold/40'}">
      <div class="flex items-center gap-3">
        <div class="p-2.5 rounded-xl ${state.selectedCourt.id === c.id ? 'bg-brand-gold text-brand-dark' : 'bg-brand-purple/20 text-brand-gold border border-brand-purple/30'}">
          ${c.icon}
        </div>
        <div>
          <div class="font-black text-white text-sm">${c.name}</div>
          <div class="text-xs text-gray-400">${c.capacity} - ${c.badge}</div>
        </div>
      </div>
      <div class="text-left font-latin">
        <span class="text-base font-black text-brand-gold">${c.hourlyRate.toLocaleString()}</span>
        <span class="text-[10px] text-gray-400 block">${CONFIG.currency}/ساعة</span>
      </div>
    </button>
  `).join('');
}

// Generate Time Slots based on live database state (Responsive for Mobile & Desktop)
function renderTimeSlots() {
  const container = document.getElementById("timeSlotsGrid");
  const noticeContainer = document.getElementById("slotsStatusNotice");
  if (!container) return;

  const damascusNow = getDamascusTime();
  const todayStr = getDamascusDateStr(damascusNow);
  const isToday = state.selectedDate === todayStr;
  const isPastDay = state.selectedDate < todayStr;

  // Clean any expired slots from user selection
  state.selectedSlots = state.selectedSlots.filter(s => !state.occupiedSlots.includes(s) && !isSlotInPast(s, state.selectedDate));

  // Compute status for all defined hours
  const allSlotsEvaluated = ALL_HOURS.map((slot) => {
    const isPast = isSlotInPast(slot.start, state.selectedDate);
    const isOccupied = state.occupiedSlots.includes(slot.start);
    const isSelected = state.selectedSlots.includes(slot.start);
    return {
      ...slot,
      isPast,
      isOccupied,
      isSelected
    };
  });

  const remainingSlots = allSlotsEvaluated.filter(s => !s.isPast);
  const pastSlots = allSlotsEvaluated.filter(s => s.isPast);

  // Render Notice Bar
  if (noticeContainer) {
    if (isPastDay) {
      noticeContainer.innerHTML = `
        <div class="flex items-center gap-2 text-red-400 font-bold">
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>هذا التاريخ قد مضى بالكامل، لا يمكن إجراء حجوزات في الماضي.</span>
        </div>
        <button type="button" onclick="selectDate('${todayStr}')" class="px-3 py-1 rounded-lg bg-brand-gold text-brand-dark font-black text-xs hover:bg-brand-goldDark transition-colors">
          الانتقال إلى اليوم
        </button>
      `;
    } else if (isToday) {
      if (remainingSlots.length === 0) {
        noticeContainer.innerHTML = `
          <div class="flex items-center gap-2 text-amber-400 font-bold">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>انتهت جميع فترات اليوم التشغيلي الحالي. يمكنك حجز موعدك ليوم غد.</span>
          </div>
          <button type="button" onclick="selectTomorrow()" class="px-3 py-1 rounded-lg bg-brand-gold text-brand-dark font-black text-xs hover:bg-brand-goldDark transition-colors">
            حجز يوم غد
          </button>
        `;
      } else {
        const timeNowFormatted = damascusNow.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' });
        noticeContainer.innerHTML = `
          <div class="flex flex-wrap items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-gray-200 font-bold text-xs">الأوقات المتبقية لليوم (الآن ${timeNowFormatted}):</span>
            <span class="text-brand-gold font-black text-xs">${remainingSlots.length} فترة متاحة</span>
            <span class="text-gray-400 text-[11px]">(حتى 02:00 فجراً)</span>
          </div>
          ${pastSlots.length > 0 ? `
            <button type="button" onclick="togglePastSlotsVisibility()" class="text-[11px] font-bold text-brand-purpleLight hover:text-brand-gold transition-colors underline underline-offset-4 cursor-pointer">
              ${state.showPastSlots ? 'إخفاء الفترات المنتهية' : `عرض الساعات المنتهية (${pastSlots.length})`}
            </button>
          ` : ''}
        `;
      }
    } else {
      // Future Days: all hours available
      noticeContainer.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-brand-gold"></span>
          <span class="text-gray-200 font-bold text-xs">جميع الفترات متاحة للحجز:</span>
          <span class="text-brand-gold font-black text-xs">18 فترة ساعية كاملة</span>
          <span class="text-gray-400 text-[11px]">(من 08:00 صباحاً حتى 02:00 فجراً)</span>
        </div>
      `;
    }
  }

  // Determine which slots to render:
  // For today, unless user explicitly toggled showPastSlots, show ONLY remainingSlots!
  let slotsToRender = allSlotsEvaluated;
  if (isToday && !state.showPastSlots) {
    slotsToRender = remainingSlots;
  }

  if (slotsToRender.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-8 text-center glass-panel rounded-2xl p-6">
        <div class="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <div class="text-sm font-bold text-white mb-1">انتهت فترات الحجز المتاحة لهذا اليوم</div>
        <p class="text-xs text-gray-400 max-w-sm mx-auto mb-4">لقد انقضت كافة ساعات العمل لهذا اليوم، اختر موعدك في الأيام القادمة للاستمتاع باللعب.</p>
        <button type="button" onclick="selectTomorrow()" class="px-5 py-2 rounded-xl bg-brand-gold text-brand-dark font-black text-xs hover:bg-brand-goldDark transition-transform hover:scale-105">
          استعراض مواعيد يوم غد
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = slotsToRender.map((slot) => {
    let extraClass = "";
    let statusLabel = "متاح";
    let statusColor = "text-brand-gold";
    let isDisabled = false;

    if (slot.isPast) {
      extraClass = "past disabled";
      statusLabel = "مضى";
      statusColor = "text-gray-500";
      isDisabled = true;
    } else if (slot.isOccupied) {
      extraClass = "disabled";
      statusLabel = "محجوز";
      statusColor = "text-red-400/80 font-bold";
      isDisabled = true;
    } else if (slot.isSelected) {
      extraClass = "selected";
      statusLabel = "تم الاختيار";
      statusColor = "text-brand-dark font-black";
    }

    return `
      <button type="button" 
        ${isDisabled ? 'disabled' : ''} 
        onclick="toggleSlot('${slot.start}')" 
        class="slot-pill ${extraClass} p-2 sm:p-3.5 rounded-xl flex flex-col items-center justify-center relative cursor-pointer min-h-[52px] sm:min-h-[62px]">
        ${slot.prime && !slot.isPast ? '<span class="absolute -top-1.5 right-1.5 sm:right-2 text-[8px] sm:text-[9px] px-1 sm:px-1.5 py-0.2 rounded bg-brand-gold/20 text-brand-gold font-bold border border-brand-gold/30">ذروة</span>' : ''}
        ${slot.isPast ? '<span class="absolute -top-1.5 left-1.5 sm:left-2 text-[8px] px-1 py-0.2 rounded bg-gray-900 text-gray-400 font-bold border border-gray-700">منتهي</span>' : ''}
        <span class="font-latin text-xs sm:text-sm font-bold ${slot.isPast ? 'text-gray-500 line-through' : (slot.isOccupied ? 'text-gray-500' : (slot.isSelected ? 'text-brand-dark font-black' : 'text-gray-200'))}">${slot.label}</span>
        <span class="text-[9px] sm:text-[10px] ${statusColor} mt-0.5">
          ${statusLabel}
        </span>
      </button>
    `;
  }).join('');
}

// Toggle Visibility of Expired Slots on Current Day
function togglePastSlotsVisibility() {
  state.showPastSlots = !state.showPastSlots;
  renderTimeSlots();
}

// Helper: Jump to Tomorrow
function selectTomorrow() {
  const d = getDamascusTime();
  d.setDate(d.getDate() + 1);
  selectDate(getDamascusDateStr(d));
}

// Check time periodically to auto-expire slots as hours pass
function checkHourlyExpiry() {
  const damascusNow = getDamascusTime();
  const todayStr = getDamascusDateStr(damascusNow);
  
  if (state.selectedDate === todayStr) {
    // If any selected slot has just expired, remove it and notify
    const beforeCount = state.selectedSlots.length;
    state.selectedSlots = state.selectedSlots.filter(s => !isSlotInPast(s, state.selectedDate));
    if (state.selectedSlots.length !== beforeCount) {
      updateBookingSummary();
    }
    renderTimeSlots();
  }
}

// Interaction Handlers
function pickCourtAndScroll(courtId) {
  selectCourt(courtId);
  const target = document.getElementById("bookingWizardSection");
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function selectCourt(courtId) {
  const found = COURTS.find(c => c.id === courtId);
  if (found) {
    state.selectedCourt = found;
    state.selectedSlots = [];
    renderCourtSelector();
    fetchRealtimeAvailability();
  }
}

function selectDate(dateStr) {
  state.selectedDate = dateStr;
  state.selectedSlots = [];
  renderCalendarDays();
  fetchRealtimeAvailability();
  
  const customInput = document.getElementById("customDatePicker");
  if (customInput) customInput.value = dateStr;
}

function onCustomDateChange(e) {
  if (e.target.value) {
    selectDate(e.target.value);
  }
}

function toggleSlot(slotTime) {
  if (state.occupiedSlots.includes(slotTime)) return;
  if (isSlotInPast(slotTime, state.selectedDate)) return;

  const idx = state.selectedSlots.indexOf(slotTime);
  if (idx > -1) {
    state.selectedSlots.splice(idx, 1);
  } else {
    state.selectedSlots.push(slotTime);
    state.selectedSlots.sort();
  }
  renderTimeSlots();
  updateBookingSummary();
}

// Summary and Price Calculation
function updateBookingSummary() {
  const hoursCount = state.selectedSlots.length;
  const totalPrice = hoursCount * state.selectedCourt.hourlyRate;

  // Summary widgets
  const courtEl = document.getElementById("summaryCourtName");
  const dateEl = document.getElementById("summaryDate");
  const hoursEl = document.getElementById("summaryHoursCount");
  const slotsListEl = document.getElementById("summarySlotsList");
  const totalEl = document.getElementById("summaryTotalPrice");
  const modalTotalEl = document.getElementById("modalPaymentTotal");

  if (courtEl) courtEl.textContent = state.selectedCourt.name;
  if (dateEl) dateEl.textContent = formatDateArabic(state.selectedDate);
  if (hoursEl) hoursEl.textContent = `${hoursCount} ساعة`;
  if (totalEl) totalEl.innerHTML = `${totalPrice.toLocaleString()} <span class="text-sm font-sans">ل.س</span>`;
  if (modalTotalEl) modalTotalEl.textContent = `${totalPrice.toLocaleString()} ${CONFIG.currency}`;

  if (slotsListEl) {
    if (hoursCount === 0) {
      slotsListEl.innerHTML = `<span class="text-gray-500 text-xs italic">يرجى اختيار ساعة واحدة على الأقل من الجدول أدناه</span>`;
    } else {
      slotsListEl.innerHTML = state.selectedSlots.map(s => {
        const slotObj = ALL_HOURS.find(h => h.start === s);
        return `<span class="px-2.5 py-1 rounded-lg text-xs bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-bold">${slotObj ? slotObj.label : s}</span>`;
      }).join(' ');
    }
  }

  // Update Proceed button state
  const proceedBtn = document.getElementById("proceedToPaymentBtn");
  if (proceedBtn) {
    if (hoursCount === 0) {
      proceedBtn.disabled = true;
      proceedBtn.classList.add("opacity-50", "cursor-not-allowed");
    } else {
      proceedBtn.disabled = false;
      proceedBtn.classList.remove("opacity-50", "cursor-not-allowed");
    }
  }

  // Update Mobile Sticky Action Bar for Phones (iPhone & Android)
  const mobileBar = document.getElementById("mobileStickyActionBar");
  const mobileCourt = document.getElementById("mobileBarCourt");
  const mobileTotal = document.getElementById("mobileBarTotal");
  const mobileHours = document.getElementById("mobileBarHours");

  if (mobileCourt) mobileCourt.textContent = state.selectedCourt.name;
  if (mobileTotal) mobileTotal.textContent = `${totalPrice.toLocaleString()} ل.س`;
  if (mobileHours) mobileHours.textContent = `(${hoursCount} ساعة)`;

  if (mobileBar) {
    if (hoursCount > 0) {
      mobileBar.classList.remove("hidden-bar");
      mobileBar.classList.add("visible-bar");
      document.body.classList.add("mobile-bar-active");
    } else {
      mobileBar.classList.add("hidden-bar");
      mobileBar.classList.remove("visible-bar");
      document.body.classList.remove("mobile-bar-active");
    }
  }
}

function formatDateArabic(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return d.toLocaleDateString('ar-SY', options);
}

// Modal and Checkout Management
function openCheckoutModal() {
  const nameInput = document.getElementById("customerNameInput");
  const phoneInput = document.getElementById("customerPhoneInput");
  const notesInput = document.getElementById("customerNotesInput");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const notes = notesInput ? notesInput.value.trim() : "";

  if (!name || !phone) {
    alert("يرجى إدخال اسمك ورقم هاتفك أولاً لمتابعة حجز الملعب.");
    if (!name && nameInput) nameInput.focus();
    else if (!phone && phoneInput) phoneInput.focus();
    return;
  }

  state.customer.name = name;
  state.customer.phone = phone;
  state.customer.notes = notes;

  // Generate unique booking ref
  state.bookingId = "TOP-" + Math.floor(100000 + Math.random() * 900000);

  // Render QR Code for Sham Cash
  generateShamCashQR();

  // Populate details inside modal
  const modalRef = document.getElementById("modalBookingRef");
  const modalCourt = document.getElementById("modalCourtName");
  const modalDate = document.getElementById("modalDate");
  const modalHours = document.getElementById("modalHours");
  const modalClient = document.getElementById("modalClientName");

  if (modalRef) modalRef.textContent = state.bookingId;
  if (modalCourt) modalCourt.textContent = state.selectedCourt.name;
  if (modalDate) modalDate.textContent = formatDateArabic(state.selectedDate);
  if (modalHours) modalHours.textContent = state.selectedSlots.join(', ');
  if (modalClient) modalClient.textContent = `${state.customer.name} (${state.customer.phone})`;

  const modal = document.getElementById("paymentModal");
  if (modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById("paymentModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }
}

// Generate ShamCash Dynamic QR Code using SVG Matrix
function generateShamCashQR() {
  const qrContainer = document.getElementById("shamCashQrBox");
  if (!qrContainer) return;

  qrContainer.innerHTML = `
    <div class="p-2 bg-white rounded-xl shadow-lg inline-block text-center border-2 border-brand-gold">
      <svg class="w-32 h-32 mx-auto" viewBox="0 0 200 200" fill="#000000">
        <rect x="15" y="15" width="45" height="45" rx="6" fill="#0f0a1a"/>
        <rect x="23" y="23" width="29" height="29" rx="3" fill="#ffffff"/>
        <rect x="29" y="29" width="17" height="17" rx="2" fill="#6b21a8"/>

        <rect x="140" y="15" width="45" height="45" rx="6" fill="#0f0a1a"/>
        <rect x="148" y="23" width="29" height="29" rx="3" fill="#ffffff"/>
        <rect x="154" y="29" width="17" height="17" rx="2" fill="#6b21a8"/>

        <rect x="15" y="140" width="45" height="45" rx="6" fill="#0f0a1a"/>
        <rect x="23" y="148" width="29" height="29" rx="3" fill="#ffffff"/>
        <rect x="29" y="154" width="17" height="17" rx="2" fill="#6b21a8"/>

        <rect x="75" y="20" width="12" height="12" fill="#171026"/>
        <rect x="95" y="25" width="12" height="12" fill="#171026"/>
        <rect x="115" y="18" width="12" height="12" fill="#171026"/>

        <rect x="20" y="75" width="12" height="12" fill="#171026"/>
        <rect x="40" y="90" width="12" height="12" fill="#171026"/>
        <rect x="75" y="75" width="20" height="20" fill="#eab308"/>
        <rect x="105" y="75" width="15" height="15" fill="#171026"/>
        <rect x="135" y="70" width="15" height="15" fill="#171026"/>
        <rect x="165" y="85" width="15" height="15" fill="#171026"/>

        <rect x="80" y="110" width="15" height="15" fill="#171026"/>
        <rect x="110" y="105" width="15" height="15" fill="#6b21a8"/>
        <rect x="135" y="115" width="15" height="15" fill="#171026"/>

        <rect x="75" y="145" width="15" height="15" fill="#171026"/>
        <rect x="105" y="140" width="15" height="15" fill="#171026"/>
        <rect x="135" y="145" width="15" height="15" fill="#171026"/>
        <rect x="160" y="155" width="20" height="20" fill="#eab308"/>

        <circle cx="100" cy="100" r="10" fill="#eab308"/>
      </svg>
      <div class="text-[10px] font-black text-brand-dark mt-1 font-latin">SHAM CASH QR</div>
    </div>
  `;
}

// Copy ShamCash Number to Clipboard
function copyShamCashNumber() {
  navigator.clipboard.writeText(CONFIG.shamCashAccount).then(() => {
    const toast = document.getElementById("copyToast");
    if (toast) {
      toast.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
      toast.classList.add("opacity-100", "translate-y-0");
      setTimeout(() => {
        toast.classList.remove("opacity-100", "translate-y-0");
        toast.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
      }, 2500);
    }
  });
}

// Automated WhatsApp Dispatcher with Full Receipt Formation
function confirmAndSendToWhatsApp() {
  const total = state.selectedSlots.length * state.selectedCourt.hourlyRate;
  const slotsJoined = state.selectedSlots.map(s => {
    const obj = ALL_HOURS.find(h => h.start === s);
    return obj ? obj.label : s;
  }).join(' و ');

  const paymentMethodLabel = state.customer.paymentMethod === 'SHAMCASH'
    ? 'تحويل عبر شام كاش (مرفق إشعار الدفع أدناه)'
    : 'دفع نقدي كاش عند الحضور في الاستقبال';

  // Structured Professional Receipt Message for Reception
  const message = 
`==============================
طلب حجز ملعب - أكاديمية توب الرياضية
==============================
رقم الحجز المرجعي: ${state.bookingId}

بيانات العميل:
- الاسم الكامل: ${state.customer.name}
- رقم الهاتف: ${state.customer.phone}

تفاصيل الحجز المطلوب:
- الملعب: ${state.selectedCourt.name}
- اليوم والتاريخ: ${formatDateArabic(state.selectedDate)}
- التوقيت الساعي: ${slotsJoined}
- إجمالي المدة: ${state.selectedSlots.length} ساعة

التفاصيل المالية:
- المبلغ الإجمالي: ${total.toLocaleString()} ${CONFIG.currency}
- طريقة الدفع المختارة: ${paymentMethodLabel}
${state.customer.notes ? `- ملاحظات إضافية: ${state.customer.notes}` : ''}
==============================
يرجى تأكيد الحجز وإدراجه في جدول المنظومة فوراً.
(مرفق صورة إشعار تحويل شام كاش في حال تم الدفع إلكترونياً)`;

  const encodedUrl = `https://wa.me/${CONFIG.receptionPhone}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp in new tab
  window.open(encodedUrl, '_blank');

  // Show digital voucher
  showDigitalVoucher();
}

// Show Printable / Digital Voucher Modal
function showDigitalVoucher() {
  closeCheckoutModal();

  const total = state.selectedSlots.length * state.selectedCourt.hourlyRate;
  const voucherModal = document.getElementById("voucherModal");
  if (!voucherModal) return;

  const vRef = document.getElementById("vouchRef");
  const vClient = document.getElementById("vouchClient");
  const vPhone = document.getElementById("vouchPhone");
  const vCourt = document.getElementById("vouchCourt");
  const vDate = document.getElementById("vouchDate");
  const vHours = document.getElementById("vouchHours");
  const vTotal = document.getElementById("vouchTotal");
  const vMethod = document.getElementById("vouchMethod");

  if (vRef) vRef.textContent = state.bookingId;
  if (vClient) vClient.textContent = state.customer.name;
  if (vPhone) vPhone.textContent = state.customer.phone;
  if (vCourt) vCourt.textContent = state.selectedCourt.name;
  if (vDate) vDate.textContent = formatDateArabic(state.selectedDate);
  if (vHours) vHours.textContent = state.selectedSlots.join(' - ');
  if (vTotal) vTotal.textContent = `${total.toLocaleString()} ${CONFIG.currency}`;
  if (vMethod) vMethod.textContent = state.customer.paymentMethod === 'SHAMCASH' ? 'شام كاش (Sham Cash)' : 'نقدي عند الحضور';

  voucherModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeVoucherModal() {
  const voucherModal = document.getElementById("voucherModal");
  if (voucherModal) {
    voucherModal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }
}

function printVoucher() {
  window.print();
}

// Setup Event Listeners
function setupEventListeners() {
  const customDatePicker = document.getElementById("customDatePicker");
  if (customDatePicker) {
    customDatePicker.addEventListener("change", onCustomDateChange);
    customDatePicker.min = getDamascusDateStr();
  }

  const shamRadio = document.getElementById("payShamCashRadio");
  const cashRadio = document.getElementById("payCashRadio");
  const shamBox = document.getElementById("shamCashPaymentDetailsBox");

  if (shamRadio) {
    shamRadio.addEventListener("change", () => {
      state.customer.paymentMethod = "SHAMCASH";
      if (shamBox) shamBox.classList.remove("hidden");
    });
  }

  if (cashRadio) {
    cashRadio.addEventListener("change", () => {
      state.customer.paymentMethod = "CASH";
      if (shamBox) shamBox.classList.add("hidden");
    });
  }
}

