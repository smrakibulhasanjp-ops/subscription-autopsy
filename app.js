(() => {
  "use strict";

  const STORAGE_KEY = "subscription_autopsy_v1";

  const CURRENCIES = {
    USD: { code: "USD", symbol: "$", locale: "en-US" },
    EUR: { code: "EUR", symbol: "€", locale: "de-DE" },
    GBP: { code: "GBP", symbol: "£", locale: "en-GB" },
    BDT: { code: "BDT", symbol: "৳", locale: "en-BD" },
    INR: { code: "INR", symbol: "₹", locale: "en-IN" },
    CAD: { code: "CAD", symbol: "C$", locale: "en-CA" },
    AUD: { code: "AUD", symbol: "A$", locale: "en-AU" }
  };

  const CATEGORY_META = {
    "AI & Dev": { color: "#2B4C6F", short: "AI" },
    "Streaming": { color: "#A63429", short: "TV" },
    "Productivity": { color: "#1B6B4A", short: "PR" },
    "Cloud & Infra": { color: "#5E4B8B", short: "CL" },
    "Health & Lifestyle": { color: "#B87A1E", short: "HL" },
    "News & Audio": { color: "#2D7A78", short: "NA" },
    "Other": { color: "#6E675F", short: "OT" }
  };

  const PRESETS = [
    // AI & Dev
    { name: "ChatGPT Plus", cost: 20.0, cycle: "monthly", category: "AI & Dev", code: "GP", color: "#107E62" },
    { name: "Claude Pro", cost: 20.0, cycle: "monthly", category: "AI & Dev", code: "CL", color: "#B35C32" },
    { name: "Cursor Pro", cost: 20.0, cycle: "monthly", category: "AI & Dev", code: "CU", color: "#1A1916" },
    { name: "GitHub Copilot", cost: 10.0, cycle: "monthly", category: "AI & Dev", code: "GH", color: "#24292F" },
    { name: "Perplexity Pro", cost: 20.0, cycle: "monthly", category: "AI & Dev", code: "PX", color: "#1E7F8C" },
    { name: "Midjourney", cost: 10.0, cycle: "monthly", category: "AI & Dev", code: "MJ", color: "#3D4C73" },
    { name: "JetBrains All Products", cost: 289.0, cycle: "yearly", category: "AI & Dev", code: "JB", color: "#C63663" },
    { name: "Vercel Pro", cost: 20.0, cycle: "monthly", category: "Cloud & Infra", code: "VC", color: "#111111" },

    // Streaming
    { name: "Netflix Standard", cost: 15.49, cycle: "monthly", category: "Streaming", code: "NF", color: "#B81D24" },
    { name: "Spotify Individual", cost: 11.99, cycle: "monthly", category: "Streaming", code: "SP", color: "#1B7A43" },
    { name: "YouTube Premium", cost: 13.99, cycle: "monthly", category: "Streaming", code: "YT", color: "#C4231C" },
    { name: "Disney+", cost: 13.99, cycle: "monthly", category: "Streaming", code: "D+", color: "#1A4D8F" },
    { name: "Apple TV+", cost: 9.99, cycle: "monthly", category: "Streaming", code: "TV", color: "#2D2D2F" },
    { name: "Max (Ad-Free)", cost: 16.99, cycle: "monthly", category: "Streaming", code: "MX", color: "#1E3A8A" },
    { name: "Amazon Prime", cost: 139.0, cycle: "yearly", category: "Streaming", code: "AP", color: "#1E6B9B" },
    { name: "Apple Music", cost: 10.99, cycle: "monthly", category: "Streaming", code: "AM", color: "#C92A49" },

    // Productivity
    { name: "Figma Professional", cost: 15.0, cycle: "monthly", category: "Productivity", code: "FG", color: "#8E3B99" },
    { name: "Notion Plus", cost: 12.0, cycle: "monthly", category: "Productivity", code: "NT", color: "#2B2926" },
    { name: "Adobe Creative Cloud", cost: 59.99, cycle: "monthly", category: "Productivity", code: "CC", color: "#B8261E" },
    { name: "1Password", cost: 35.88, cycle: "yearly", category: "Productivity", code: "1P", color: "#1E65B0" },
    { name: "Microsoft 365", cost: 99.99, cycle: "yearly", category: "Productivity", code: "M3", color: "#C24A22" },
    { name: "Linear Plus", cost: 14.0, cycle: "monthly", category: "Productivity", code: "LN", color: "#4D57A6" },
    { name: "Raycast Pro", cost: 10.0, cycle: "monthly", category: "Productivity", code: "RC", color: "#C63C3C" },
    { name: "Canva Pro", cost: 15.0, cycle: "monthly", category: "Productivity", code: "CV", color: "#2176A8" },

    // Cloud & Infra
    { name: "iCloud+ (2TB)", cost: 9.99, cycle: "monthly", category: "Cloud & Infra", code: "iC", color: "#2969B0" },
    { name: "Google One (2TB)", cost: 9.99, cycle: "monthly", category: "Cloud & Infra", code: "G1", color: "#2E7D55" },
    { name: "Domain + Cloud VPS", cost: 180.0, cycle: "yearly", category: "Cloud & Infra", code: "VP", color: "#4E417A" },
    { name: "Dropbox Plus", cost: 11.99, cycle: "monthly", category: "Cloud & Infra", code: "DB", color: "#1E5BB8" },
    { name: "Proton Unlimited", cost: 119.88, cycle: "yearly", category: "Cloud & Infra", code: "PR", color: "#5A4499" },

    // Health & Lifestyle
    { name: "Local Gym Membership", cost: 45.0, cycle: "monthly", category: "Health & Lifestyle", code: "GY", color: "#A86C18" },
    { name: "Strava Subscription", cost: 79.99, cycle: "yearly", category: "Health & Lifestyle", code: "ST", color: "#C94A1E" },
    { name: "Headspace", cost: 69.99, cycle: "yearly", category: "Health & Lifestyle", code: "HS", color: "#C86D1F" },

    // News & Audio
    { name: "Audible Premium Plus", cost: 14.95, cycle: "monthly", category: "News & Audio", code: "AU", color: "#B86E14" },
    { name: "NYTimes / News Bundle", cost: 17.0, cycle: "monthly", category: "News & Audio", code: "NY", color: "#2A2927" },
    { name: "Substack Publications", cost: 15.0, cycle: "monthly", category: "News & Audio", code: "SB", color: "#C7511F" }
  ];

  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH_FULL = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Application State
  let state = {
    currency: "USD",
    hourlyRate: 35,
    annualReturn: 7.0,
    isDemo: true,
    subscriptions: []
  };

  let ui = {
    presetCategory: "All",
    presetQuery: "",
    presetsCollapsed: false,
    ledgerQuery: "",
    ledgerCategory: "ALL",
    ledgerSort: "cost-desc",
    hoveredCategory: null
  };

  // DOM Cache
  const el = {};

  function cacheDom() {
    const ids = [
      "currencySelect", "btnLoadDemo", "btnClearAll", "exportDropdown", "btnExportToggle",
      "exportMenu", "btnExportJSON", "btnImportJSONTrigger", "btnExportCSV", "btnExportMD",
      "importFileInput", "demoNotice", "demoSampleTotal", "btnDismissDemo",
      "kpiActiveCount", "kpiMonthlyBurn", "kpiDailyBurn", "kpiWeeklyBurn",
      "kpiLargestChip", "kpiYearlyTotal", "kpiYearlyNote",
      "kpiWorkdays", "kpiLifeHours", "hourlyCurrencyPrefix", "hourlyRateInput", "hourlyRateSlider",
      "kpiReturnBadge", "kpiTenYearCost", "kpiCompoundBreakdown", "returnRateReadout", "returnRateSlider",
      "whatIfBanner", "whatIfIdle", "whatIfActive", "whatIfCutCount", "whatIfCutPlural",
      "whatIfMonthly", "whatIfYearly", "whatIfHours", "whatIfTenYear", "btnResetWhatIf", "btnPurgeCut",
      "presetSearch", "btnTogglePresets", "presetsBody", "presetCategoryTabs", "presetsGrid",
      "formPanelTitle", "btnCancelEdit", "subForm", "subEditId", "subName", "subCost",
      "formCurrencyCode", "subCycle", "subCategory", "subRenewalDay", "subRenewalMonth",
      "renewalMonthField", "subNote", "formImpactPreview", "btnSubmitSub",
      "ledgerMeta", "ledgerSearch", "ledgerCategoryFilter", "ledgerSort", "ledgerList",
      "btnResetCategoryFilter", "donutSvg", "donutCenterLabel", "donutCenterValue", "donutCenterSub", "donutLegend",
      "cashflowTooltip", "cashflowSvg", "cashflowFootnote", "renewalTimeline",
      "mdModal", "btnCloseMdModal", "mdReportTextarea", "btnCopyMd", "btnDownloadMd", "toast"
    ];
    for (const id of ids) {
      el[id] = document.getElementById(id);
    }
  }

  // =========================================================================
  // Financial Math & Date Helpers
  // =========================================================================
  function monthlyEquivalent(cost, cycle) {
    const c = Number(cost) || 0;
    switch (cycle) {
      case "weekly":
        return (c * 52) / 12;
      case "quarterly":
        return c / 3;
      case "yearly":
        return c / 12;
      case "monthly":
      default:
        return c;
    }
  }

  function yearlyEquivalent(cost, cycle) {
    return monthlyEquivalent(cost, cycle) * 12;
  }

  function compoundFutureValue(monthlyContribution, annualRatePct, years = 10) {
    const p = Number(monthlyContribution) || 0;
    const months = years * 12;
    const r = (Number(annualRatePct) || 0) / 100 / 12;
    if (p <= 0) return 0;
    if (r <= 0) return p * months;
    return p * ((Math.pow(1 + r, months) - 1) / r);
  }

  function formatMoney(amount, decimals = 2) {
    const curr = CURRENCIES[state.currency] || CURRENCIES.USD;
    const num = Number(amount) || 0;
    const formatted = Math.abs(num).toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return (num < 0 ? "-" : "") + curr.symbol + formatted;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clampDay(year, monthIndex, day) {
    const lastDay = new Date(year, monthIndex + 1, 0).getDate();
    return Math.min(Math.max(1, day || 1), lastDay);
  }

  function getNextRenewalInfo(sub, referenceDate = new Date()) {
    const today = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
    const day = Math.min(31, Math.max(1, parseInt(sub.renewalDay, 10) || 1));
    const month1 = Math.min(12, Math.max(1, parseInt(sub.renewalMonth, 10) || (today.getMonth() + 1)));

    let nextDate;

    if (sub.cycle === "weekly") {
      // Treat renewalDay % 7 as weekday (0=Sun..6=Sat) for deterministic upcoming weekly date
      const targetDow = day % 7;
      const diff = (targetDow - today.getDay() + 7) % 7;
      nextDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + diff);
    } else if (sub.cycle === "monthly") {
      const candidate = new Date(today.getFullYear(), today.getMonth(), clampDay(today.getFullYear(), today.getMonth(), day));
      if (candidate < today) {
        const ny = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();
        const nm = (today.getMonth() + 1) % 12;
        nextDate = new Date(ny, nm, clampDay(ny, nm, day));
      } else {
        nextDate = candidate;
      }
    } else if (sub.cycle === "quarterly") {
      const anchorMonthIdx = month1 - 1;
      let best = null;
      for (let offset = -4; offset <= 8; offset++) {
        const totalMonths = today.getFullYear() * 12 + anchorMonthIdx + offset * 3;
        const y = Math.floor(totalMonths / 12);
        const m = ((totalMonths % 12) + 12) % 12;
        const d = new Date(y, m, clampDay(y, m, day));
        if (d >= today && (!best || d < best)) {
          best = d;
        }
      }
      nextDate = best || today;
    } else {
      // yearly
      const mIdx = month1 - 1;
      let candidate = new Date(today.getFullYear(), mIdx, clampDay(today.getFullYear(), mIdx, day));
      if (candidate < today) {
        candidate = new Date(today.getFullYear() + 1, mIdx, clampDay(today.getFullYear() + 1, mIdx, day));
      }
      nextDate = candidate;
    }

    const msPerDay = 86400000;
    const daysAway = Math.round((nextDate - today) / msPerDay);
    const label = `${MONTH_NAMES[nextDate.getMonth()]} ${nextDate.getDate()}, ${nextDate.getFullYear()}`;
    return { date: nextDate, daysAway, label };
  }

  function buildTwelveMonthCashflow(activeSubs) {
    const now = new Date();
    const startMonth = now.getMonth();
    const startYear = now.getFullYear();
    const buckets = [];

    for (let i = 0; i < 12; i++) {
      const mIdx = (startMonth + i) % 12;
      const year = startYear + Math.floor((startMonth + i) / 12);
      const month1 = mIdx + 1;
      let total = 0;
      const spikes = [];

      for (const sub of activeSubs) {
        const cost = Number(sub.cost) || 0;
        const rMonth1 = parseInt(sub.renewalMonth, 10) || 1;
        if (sub.cycle === "monthly") {
          total += cost;
        } else if (sub.cycle === "weekly") {
          total += (cost * 52) / 12;
        } else if (sub.cycle === "quarterly") {
          if (((month1 - rMonth1) % 3 + 3) % 3 === 0) {
            total += cost;
            spikes.push({ name: sub.name, cost, cycle: "quarterly" });
          }
        } else if (sub.cycle === "yearly") {
          if (month1 === rMonth1) {
            total += cost;
            spikes.push({ name: sub.name, cost, cycle: "yearly" });
          }
        }
      }

      buckets.push({
        label: MONTH_NAMES[mIdx],
        fullLabel: `${MONTH_FULL[mIdx]} ${year}`,
        total,
        spikes
      });
    }

    const avg = buckets.reduce((acc, b) => acc + b.total, 0) / 12;
    for (const b of buckets) {
      b.isSpike = b.spikes.length > 0 && b.total > avg * 1.12;
    }

    return { buckets, avg };
  }

  // =========================================================================
  // Demo Data & Persistence
  // =========================================================================
  function createDemoSubscriptions() {
    const now = new Date();
    const curMonth = now.getMonth() + 1;
    const plusMonth = (offset) => ((curMonth - 1 + offset) % 12) + 1;

    return [
      { id: "demo-1", name: "Netflix Standard", cost: 15.49, cycle: "monthly", category: "Streaming", renewalDay: 4, renewalMonth: curMonth, note: "Barely watched last month", active: true, code: "NF", color: "#B81D24" },
      { id: "demo-2", name: "Spotify Individual", cost: 11.99, cycle: "monthly", category: "Streaming", renewalDay: 9, renewalMonth: curMonth, note: "", active: true, code: "SP", color: "#1B7A43" },
      { id: "demo-3", name: "YouTube Premium", cost: 13.99, cycle: "monthly", category: "Streaming", renewalDay: 14, renewalMonth: curMonth, note: "Daily driver", active: true, code: "YT", color: "#C4231C" },
      { id: "demo-4", name: "ChatGPT Plus", cost: 20.0, cycle: "monthly", category: "AI & Dev", renewalDay: 18, renewalMonth: curMonth, note: "Overlaps with Claude Pro?", active: true, code: "GP", color: "#107E62" },
      { id: "demo-5", name: "Claude Pro", cost: 20.0, cycle: "monthly", category: "AI & Dev", renewalDay: 21, renewalMonth: curMonth, note: "", active: true, code: "CL", color: "#B35C32" },
      { id: "demo-6", name: "Cursor Pro", cost: 20.0, cycle: "monthly", category: "AI & Dev", renewalDay: 12, renewalMonth: curMonth, note: "", active: true, code: "CU", color: "#1A1916" },
      { id: "demo-7", name: "GitHub Copilot", cost: 10.0, cycle: "monthly", category: "AI & Dev", renewalDay: 27, renewalMonth: curMonth, note: "Check if needed alongside Cursor", active: true, code: "GH", color: "#24292F" },
      { id: "demo-8", name: "iCloud+ (2TB)", cost: 9.99, cycle: "monthly", category: "Cloud & Infra", renewalDay: 6, renewalMonth: curMonth, note: "", active: true, code: "iC", color: "#2969B0" },
      { id: "demo-9", name: "Amazon Prime", cost: 139.0, cycle: "yearly", category: "Streaming", renewalDay: 19, renewalMonth: plusMonth(2), note: "Annual renewal spike — review before billing", active: true, code: "AP", color: "#1E6B9B" },
      { id: "demo-10", name: "Figma Professional", cost: 15.0, cycle: "monthly", category: "Productivity", renewalDay: 11, renewalMonth: curMonth, note: "Downgrade to Starter between projects", active: true, code: "FG", color: "#8E3B99" },
      { id: "demo-11", name: "Notion Plus", cost: 12.0, cycle: "monthly", category: "Productivity", renewalDay: 24, renewalMonth: curMonth, note: "", active: true, code: "NT", color: "#2B2926" },
      { id: "demo-12", name: "Domain + Cloud VPS", cost: 180.0, cycle: "yearly", category: "Cloud & Infra", renewalDay: 8, renewalMonth: plusMonth(5), note: "Side-project server — audit usage", active: true, code: "VP", color: "#4E417A" },
      { id: "demo-13", name: "Local Gym Membership", cost: 45.0, cycle: "monthly", category: "Health & Lifestyle", renewalDay: 1, renewalMonth: curMonth, note: "Requires 30-day written notice to cancel", active: true, code: "GY", color: "#A86C18" }
    ];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.subscriptions)) {
          state = {
            currency: CURRENCIES[parsed.currency] ? parsed.currency : "USD",
            hourlyRate: Number(parsed.hourlyRate) > 0 ? Number(parsed.hourlyRate) : 35,
            annualReturn: Number.isFinite(Number(parsed.annualReturn)) ? Number(parsed.annualReturn) : 7.0,
            isDemo: Boolean(parsed.isDemo),
            subscriptions: parsed.subscriptions.map(normalizeSubscription)
          };
          return;
        }
      }
    } catch (_err) {
      // Fallback to realistic demo data
    }
    state = {
      currency: "USD",
      hourlyRate: 35,
      annualReturn: 7.0,
      isDemo: true,
      subscriptions: createDemoSubscriptions()
    };
    saveState();
  }

  function normalizeSubscription(raw) {
    const category = CATEGORY_META[raw.category] ? raw.category : "Other";
    const name = String(raw.name || "Untitled").trim().slice(0, 60);
    const code = raw.code || makeMonogram(name);
    const color = raw.color || CATEGORY_META[category].color;
    return {
      id: raw.id || "sub-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      name,
      cost: Math.max(0.01, Number(raw.cost) || 0.01),
      cycle: ["weekly", "monthly", "quarterly", "yearly"].includes(raw.cycle) ? raw.cycle : "monthly",
      category,
      renewalDay: Math.min(31, Math.max(1, parseInt(raw.renewalDay, 10) || 15)),
      renewalMonth: Math.min(12, Math.max(1, parseInt(raw.renewalMonth, 10) || (new Date().getMonth() + 1))),
      note: String(raw.note || "").trim().slice(0, 100),
      active: raw.active !== false,
      code,
      color
    };
  }

  function makeMonogram(name) {
    const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return String(name || "?").slice(0, 2).toUpperCase();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore quota issues in restricted browsing modes
    }
  }

  // =========================================================================
  // Rendering
  // =========================================================================
  function renderAll() {
    syncControls();
    renderDemoNotice();
    renderKpisAndWhatIf();
    renderPresets();
    renderLedger();
    renderDonutChart();
    renderCashflowChart();
    renderUpcomingTimeline();
    updateFormImpactPreview();
  }

  function syncControls() {
    const curr = CURRENCIES[state.currency] || CURRENCIES.USD;
    el.currencySelect.value = curr.code;
    el.hourlyCurrencyPrefix.textContent = curr.symbol;
    el.formCurrencyCode.textContent = curr.code;

    el.hourlyRateInput.value = state.hourlyRate;
    el.hourlyRateSlider.value = Math.min(250, Math.max(5, state.hourlyRate));

    el.returnRateSlider.value = state.annualReturn;
    el.returnRateReadout.textContent = `${Number(state.annualReturn).toFixed(1)}%`;
    el.kpiReturnBadge.textContent = `${Number(state.annualReturn).toFixed(1)}% APY`;

    const cycle = el.subCycle.value;
    el.renewalMonthField.style.display = (cycle === "yearly" || cycle === "quarterly") ? "flex" : "none";
  }

  function renderDemoNotice() {
    if (state.isDemo && state.subscriptions.length > 0) {
      const totalMo = state.subscriptions.reduce((s, x) => s + monthlyEquivalent(x.cost, x.cycle), 0);
      el.demoSampleTotal.textContent = `${formatMoney(totalMo, 0)}/mo`;
      el.demoNotice.hidden = false;
    } else {
      el.demoNotice.hidden = true;
    }
  }

  function renderKpisAndWhatIf() {
    const activeSubs = state.subscriptions.filter((s) => s.active);
    const cutSubs = state.subscriptions.filter((s) => !s.active);

    const activeMonthly = activeSubs.reduce((sum, s) => sum + monthlyEquivalent(s.cost, s.cycle), 0);
    const activeYearly = activeMonthly * 12;
    const activeDaily = activeYearly / 365;
    const activeWeekly = activeYearly / 52;

    const hourly = Math.max(1, Number(state.hourlyRate) || 1);
    const lifeHours = activeYearly / hourly;
    const workdays = lifeHours / 8;

    const tenYearFv = compoundFutureValue(activeMonthly, state.annualReturn, 10);
    const tenYearPrincipal = activeMonthly * 120;
    const tenYearGrowth = Math.max(0, tenYearFv - tenYearPrincipal);

    // Largest active item
    let largest = null;
    for (const s of activeSubs) {
      if (!largest || monthlyEquivalent(s.cost, s.cycle) > monthlyEquivalent(largest.cost, largest.cycle)) {
        largest = s;
      }
    }

    el.kpiActiveCount.textContent = `${activeSubs.length} active`;
    el.kpiMonthlyBurn.textContent = formatMoney(activeMonthly, 2);
    el.kpiDailyBurn.textContent = `${formatMoney(activeDaily, 2)} / day`;
    el.kpiWeeklyBurn.textContent = `${formatMoney(activeWeekly, 2)} / wk`;

    el.kpiYearlyTotal.textContent = formatMoney(activeYearly, 2);
    el.kpiLargestChip.textContent = largest ? `Top: ${largest.name.slice(0, 14)}` : "Top: —";
    el.kpiYearlyNote.textContent = cutSubs.length > 0
      ? `${cutSubs.length} item${cutSubs.length === 1 ? "" : "s"} paused in what-if simulation`
      : "Recurring cash leaving every 12 months";

    el.kpiLifeHours.textContent = `${lifeHours.toFixed(1)} hrs`;
    el.kpiWorkdays.textContent = `${workdays.toFixed(1)} workdays`;

    el.kpiTenYearCost.textContent = formatMoney(tenYearFv, 0);
    el.kpiCompoundBreakdown.textContent = `Cash ${formatMoney(tenYearPrincipal, 0)} + ${formatMoney(tenYearGrowth, 0)} growth`;

    // What-If Cancel Banner
    if (cutSubs.length === 0) {
      el.whatIfBanner.classList.remove("is-active");
      el.whatIfBanner.classList.add("is-idle");
      el.whatIfIdle.hidden = false;
      el.whatIfActive.hidden = true;
    } else {
      const cutMonthly = cutSubs.reduce((sum, s) => sum + monthlyEquivalent(s.cost, s.cycle), 0);
      const cutYearly = cutMonthly * 12;
      const cutHours = cutYearly / hourly;
      const cutTenYear = compoundFutureValue(cutMonthly, state.annualReturn, 10);

      el.whatIfBanner.classList.remove("is-idle");
      el.whatIfBanner.classList.add("is-active");
      el.whatIfIdle.hidden = true;
      el.whatIfActive.hidden = false;

      el.whatIfCutCount.textContent = String(cutSubs.length);
      el.whatIfCutPlural.textContent = cutSubs.length === 1 ? "" : "s";
      el.whatIfMonthly.textContent = `+${formatMoney(cutMonthly, 2)}`;
      el.whatIfYearly.textContent = `+${formatMoney(cutYearly, 2)}`;
      el.whatIfHours.textContent = `+${cutHours.toFixed(1)} hrs`;
      el.whatIfTenYear.textContent = `+${formatMoney(cutTenYear, 0)}`;
    }
  }

  function renderPresets() {
    el.presetsBody.hidden = ui.presetsCollapsed;
    el.btnTogglePresets.textContent = ui.presetsCollapsed ? "Expand" : "Collapse";
    el.btnTogglePresets.setAttribute("aria-expanded", String(!ui.presetsCollapsed));
    if (ui.presetsCollapsed) return;

    const categories = ["All", ...Object.keys(CATEGORY_META).filter((c) => c !== "Other")];
    el.presetCategoryTabs.innerHTML = categories
      .map((cat) => {
        const activeCls = ui.presetCategory === cat ? " is-active" : "";
        return `<button type="button" class="cat-pill${activeCls}" data-preset-cat="${escapeHtml(cat)}" role="tab" aria-selected="${ui.presetCategory === cat}">${escapeHtml(cat)}</button>`;
      })
      .join("");

    const q = ui.presetQuery.trim().toLowerCase();
    const existingNames = new Set(state.subscriptions.map((s) => s.name.toLowerCase()));
    const filtered = PRESETS.filter((p) => {
      if (ui.presetCategory !== "All" && p.category !== ui.presetCategory) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
      return true;
    });

    if (filtered.length === 0) {
      el.presetsGrid.innerHTML = `<div style="grid-column:1/-1;font-size:12.5px;color:var(--ink-muted);padding:10px 4px;">No presets match "${escapeHtml(ui.presetQuery)}". Add it below as a custom subscription.</div>`;
      return;
    }

    el.presetsGrid.innerHTML = filtered
      .map((p) => {
        const idx = PRESETS.indexOf(p);
        const already = existingNames.has(p.name.toLowerCase());
        const cycleShort = p.cycle === "yearly" ? "/yr" : p.cycle === "quarterly" ? "/qtr" : p.cycle === "weekly" ? "/wk" : "/mo";
        return `
          <button type="button" class="preset-btn${already ? " is-in-ledger" : ""}" data-preset-index="${idx}" title="Click to add ${escapeHtml(p.name)}">
            <span class="preset-icon" style="background:${escapeHtml(p.color)}">${escapeHtml(p.code)}</span>
            <span class="preset-info">
              <span class="preset-name">${escapeHtml(p.name)}</span>
              <span class="preset-price tabular-nums">${escapeHtml(formatMoney(p.cost, 2))}${cycleShort}${already ? " ✓" : ""}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function renderLedger() {
    const q = ui.ledgerQuery.trim().toLowerCase();
    const cat = ui.ledgerCategory;

    el.ledgerCategoryFilter.value = cat;
    el.btnResetCategoryFilter.hidden = cat === "ALL";

    let items = state.subscriptions.filter((s) => {
      if (cat !== "ALL" && s.category !== cat) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.category.toLowerCase().includes(q) && !s.note.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    items = items.slice().sort((a, b) => {
      if (ui.ledgerSort === "cost-desc") {
        return monthlyEquivalent(b.cost, b.cycle) - monthlyEquivalent(a.cost, a.cycle);
      }
      if (ui.ledgerSort === "cost-asc") {
        return monthlyEquivalent(a.cost, a.cycle) - monthlyEquivalent(b.cost, b.cycle);
      }
      if (ui.ledgerSort === "renewal-asc") {
        return getNextRenewalInfo(a).daysAway - getNextRenewalInfo(b).daysAway;
      }
      return a.name.localeCompare(b.name);
    });

    el.ledgerMeta.textContent = `${items.length} of ${state.subscriptions.length} subscriptions shown · Toggle switches to simulate canceling.`;

    if (items.length === 0) {
      el.ledgerList.innerHTML = `
        <div class="ledger-empty">
          <h3>${state.subscriptions.length === 0 ? "Your ledger is spotless." : "No matching subscriptions."}</h3>
          <p>${state.subscriptions.length === 0 ? "Click any quick-add preset above or enter your first recurring bill in the form." : "Try clearing your search or category filter."}</p>
        </div>
      `;
      return;
    }

    const hourly = Math.max(1, Number(state.hourlyRate) || 1);

    el.ledgerList.innerHTML = items
      .map((s) => {
        const mo = monthlyEquivalent(s.cost, s.cycle);
        const yr = mo * 12;
        const hrs = yr / hourly;
        const fv10 = compoundFutureValue(mo, state.annualReturn, 10);
        const renewal = getNextRenewalInfo(s);
        const cycleLabel = s.cycle.charAt(0).toUpperCase() + s.cycle.slice(1);
        const billDetail = s.cycle === "monthly"
          ? `${formatMoney(s.cost, 2)}/mo`
          : `${formatMoney(s.cost, 2)}/${s.cycle === "yearly" ? "yr" : s.cycle === "quarterly" ? "qtr" : "wk"} (${formatMoney(mo, 2)}/mo)`;

        return `
          <article class="sub-row${s.active ? "" : " is-cut"}" data-sub-id="${escapeHtml(s.id)}">
            <label class="whatif-switch" title="${s.active ? "Toggle OFF to simulate canceling" : "Toggle ON to keep active"}">
              <input type="checkbox" class="sub-toggle-input" data-toggle-id="${escapeHtml(s.id)}" ${s.active ? "checked" : ""} aria-label="Include ${escapeHtml(s.name)} in active spend" />
              <span class="switch-track"></span>
            </label>

            <div class="sub-main">
              <div class="sub-avatar" style="background:${escapeHtml(s.color)}">${escapeHtml(s.code)}</div>
              <div class="sub-identity">
                <div class="sub-title-line">
                  <span class="sub-title-text">${escapeHtml(s.name)}</span>
                  <span class="tag-pill">${escapeHtml(s.category)}</span>
                  <span class="tag-pill">${escapeHtml(cycleLabel)}</span>
                  ${s.active ? "" : `<span class="tag-pill tag-cut">SIMULATED CANCEL</span>`}
                </div>
                <div class="sub-meta-line">
                  <span>Next: ${escapeHtml(renewal.label)} (${renewal.daysAway === 0 ? "today" : `in ${renewal.daysAway}d`})</span>
                  <span>&middot;</span>
                  <span class="tabular-nums">${hrs.toFixed(1)} life hrs/yr</span>
                  ${s.note ? `<span>&middot;</span><span class="sub-note-tag">&#9873; ${escapeHtml(s.note)}</span>` : ""}
                </div>
              </div>
            </div>

            <div class="sub-metrics tabular-nums">
              <span class="sub-monthly-cost">${escapeHtml(billDetail)}</span>
              <span class="sub-secondary-cost">${escapeHtml(formatMoney(yr, 2))}/yr</span>
              <span class="sub-opportunity">10-yr cost: ${escapeHtml(formatMoney(fv10, 0))}</span>
            </div>

            <div class="sub-row-actions">
              <button type="button" class="icon-btn" data-edit-id="${escapeHtml(s.id)}" title="Edit ${escapeHtml(s.name)}" aria-label="Edit ${escapeHtml(s.name)}">&#9998;</button>
              <button type="button" class="icon-btn icon-btn-danger" data-delete-id="${escapeHtml(s.id)}" title="Delete ${escapeHtml(s.name)}" aria-label="Delete ${escapeHtml(s.name)}">&times;</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderDonutChart() {
    const activeSubs = state.subscriptions.filter((s) => s.active);
    const totalsByCat = {};
    let grandYearly = 0;

    for (const s of activeSubs) {
      const yr = yearlyEquivalent(s.cost, s.cycle);
      totalsByCat[s.category] = (totalsByCat[s.category] || 0) + yr;
      grandYearly += yr;
    }

    const entries = Object.entries(totalsByCat)
      .map(([category, yearly]) => ({
        category,
        yearly,
        monthly: yearly / 12,
        pct: grandYearly > 0 ? (yearly / grandYearly) * 100 : 0,
        color: (CATEGORY_META[category] && CATEGORY_META[category].color) || "#6E675F"
      }))
      .sort((a, b) => b.yearly - a.yearly);

    const cx = 120;
    const cy = 120;
    const radius = 84;
    const circumference = 2 * Math.PI * radius;

    if (entries.length === 0 || grandYearly <= 0) {
      el.donutSvg.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#E4DDD0" stroke-width="28" />`;
      el.donutCenterLabel.textContent = "Active / Yr";
      el.donutCenterValue.textContent = formatMoney(0, 0);
      el.donutCenterSub.textContent = "0% active";
      el.donutLegend.innerHTML = `<li style="font-size:12.5px;color:var(--ink-muted);text-align:center;">Add or enable subscriptions to inspect category share.</li>`;
      return;
    }

    let offsetAcc = 0;
    const slicesSvg = entries
      .map((entry) => {
        const fraction = entry.yearly / grandYearly;
        const dashLen = Math.max(0, fraction * circumference - 1.5);
        const dashOffset = -offsetAcc;
        offsetAcc += fraction * circumference;
        const isSelected = ui.ledgerCategory === entry.category;
        return `
          <circle
            class="donut-slice"
            cx="${cx}" cy="${cy}" r="${radius}"
            fill="none"
            stroke="${escapeHtml(entry.color)}"
            stroke-width="${isSelected ? 33 : 28}"
            stroke-dasharray="${dashLen.toFixed(2)} ${circumference.toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"
            transform="rotate(-90 ${cx} ${cy})"
            data-donut-cat="${escapeHtml(entry.category)}"
          />
        `;
      })
      .join("");

    el.donutSvg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#F2EDE3" stroke-width="28" />
      ${slicesSvg}
    `;

    // Update center label based on hover or total
    const focusEntry = ui.hoveredCategory
      ? entries.find((e) => e.category === ui.hoveredCategory)
      : null;

    if (focusEntry) {
      el.donutCenterLabel.textContent = focusEntry.category;
      el.donutCenterValue.textContent = formatMoney(focusEntry.yearly, 0);
      el.donutCenterSub.textContent = `${focusEntry.pct.toFixed(1)}% · ${formatMoney(focusEntry.monthly, 0)}/mo`;
    } else {
      el.donutCenterLabel.textContent = "Active / Yr";
      el.donutCenterValue.textContent = formatMoney(grandYearly, 0);
      el.donutCenterSub.textContent = `${formatMoney(grandYearly / 12, 0)}/mo`;
    }

    el.donutLegend.innerHTML = entries
      .map((e) => {
        const selectedCls = ui.ledgerCategory === e.category ? " is-selected" : "";
        return `
          <li class="legend-item${selectedCls}" data-legend-cat="${escapeHtml(e.category)}">
            <span class="legend-left">
              <span class="legend-swatch" style="background:${escapeHtml(e.color)}"></span>
              <span>${escapeHtml(e.category)}</span>
            </span>
            <span class="legend-right tabular-nums">${e.pct.toFixed(1)}% &middot; ${escapeHtml(formatMoney(e.yearly, 0))}/yr</span>
          </li>
        `;
      })
      .join("");
  }

  function renderCashflowChart() {
    const activeSubs = state.subscriptions.filter((s) => s.active);
    const { buckets, avg } = buildTwelveMonthCashflow(activeSubs);
    const maxVal = Math.max(10, ...buckets.map((b) => b.total));

    const svgW = 420;
    const svgH = 210;
    const padL = 44;
    const padR = 12;
    const padT = 18;
    const padB = 30;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const step = plotW / 12;
    const barW = Math.max(12, step - 9);

    // 3 horizontal gridlines (0, 50%, 100%)
    const gridLines = [0, 0.5, 1]
      .map((ratio) => {
        const y = padT + plotH * (1 - ratio);
        const val = maxVal * ratio;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${svgW - padR}" y2="${y.toFixed(1)}" stroke="${ratio === 0 ? "#C9BFB0" : "#ECE6DB"}" stroke-width="1" />
          <text x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="9.5" fill="#7C756A">${escapeHtml(formatCompactMoney(val))}</text>
        `;
      })
      .join("");

    // Average line
    const avgY = padT + plotH * (1 - Math.min(1, avg / maxVal));
    const avgLine = avg > 0
      ? `<line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${svgW - padR}" y2="${avgY.toFixed(1)}" stroke="#1B6B4A" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.8" />`
      : "";

    const bars = buckets
      .map((b, i) => {
        const h = Math.max(2, (b.total / maxVal) * plotH);
        const x = padL + i * step + (step - barW) / 2;
        const y = padT + plotH - h;
        const fill = b.isSpike ? "#A63429" : "#2B4C6F";
        return `
          <g class="cashflow-bar-group" data-cf-index="${i}">
            <rect x="${(padL + i * step).toFixed(1)}" y="${padT}" width="${step.toFixed(1)}" height="${plotH + padB}" fill="transparent" />
            <rect class="cashflow-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${fill}" />
            <text x="${(x + barW / 2).toFixed(1)}" y="${svgH - 10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="${b.isSpike ? "#A63429" : "#5C574E"}" font-weight="${b.isSpike ? "700" : "500"}">${escapeHtml(b.label)}</text>
          </g>
        `;
      })
      .join("");

    el.cashflowSvg.innerHTML = gridLines + avgLine + bars;
    el.cashflowSvg._buckets = buckets;

    const peak = buckets.reduce((best, b) => (b.total > best.total ? b : best), buckets[0]);
    const spikeCount = buckets.filter((b) => b.isSpike).length;
    if (activeSubs.length === 0) {
      el.cashflowFootnote.textContent = "No active recurring cashflows scheduled.";
    } else if (spikeCount > 0) {
      el.cashflowFootnote.innerHTML = `Peak month: <strong>${escapeHtml(peak.fullLabel)}</strong> at <strong>${escapeHtml(formatMoney(peak.total, 2))}</strong> (avg ${escapeHtml(formatMoney(avg, 2))}/mo).`;
    } else {
      el.cashflowFootnote.innerHTML = `Steady monthly cashflow averaging <strong>${escapeHtml(formatMoney(avg, 2))}/mo</strong> (no annual renewal spikes).`;
    }
  }

  function formatCompactMoney(val) {
    const curr = CURRENCIES[state.currency] || CURRENCIES.USD;
    if (val >= 1000) {
      return curr.symbol + (val / 1000).toFixed(1) + "k";
    }
    return curr.symbol + Math.round(val);
  }

  function renderUpcomingTimeline() {
    const activeSubs = state.subscriptions.filter((s) => s.active);
    if (activeSubs.length === 0) {
      el.renewalTimeline.innerHTML = `<li style="font-size:12.5px;color:var(--ink-muted);padding:8px 2px;">No upcoming active renewals.</li>`;
      return;
    }

    const upcoming = activeSubs
      .map((sub) => ({ sub, info: getNextRenewalInfo(sub) }))
      .sort((a, b) => a.info.daysAway - b.info.daysAway)
      .slice(0, 8);

    el.renewalTimeline.innerHTML = upcoming
      .map(({ sub, info }) => {
        const urgencyCls = info.daysAway <= 3 ? " is-urgent" : info.daysAway <= 7 ? " is-soon" : "";
        const dayText = info.daysAway === 0 ? "Due today" : info.daysAway === 1 ? "Tomorrow" : `In ${info.daysAway} days`;
        return `
          <li class="renewal-item">
            <div class="renewal-left">
              <span class="renewal-name">${escapeHtml(sub.name)}</span>
              <span class="renewal-date-line">${escapeHtml(info.label)}${sub.note ? ` &middot; ${escapeHtml(sub.note)}` : ""}</span>
            </div>
            <div class="renewal-right tabular-nums">
              <span class="renewal-amount">${escapeHtml(formatMoney(sub.cost, 2))}</span>
              <span class="days-pill${urgencyCls}">${escapeHtml(dayText)}</span>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function updateFormImpactPreview() {
    const cost = parseFloat(el.subCost.value);
    const cycle = el.subCycle.value;
    if (!Number.isFinite(cost) || cost <= 0) {
      el.formImpactPreview.textContent = "Enter a cost to preview its 10-year impact.";
      return;
    }
    const mo = monthlyEquivalent(cost, cycle);
    const yr = mo * 12;
    const hrs = yr / Math.max(1, Number(state.hourlyRate) || 1);
    const fv10 = compoundFutureValue(mo, state.annualReturn, 10);
    el.formImpactPreview.innerHTML = `True cost: <strong>${escapeHtml(formatMoney(yr, 2))}/yr</strong> &middot; ${hrs.toFixed(1)} life hrs/yr &middot; <strong>${escapeHtml(formatMoney(fv10, 0))}</strong> over 10 yrs`;
  }

  // =========================================================================
  // Data Portability (JSON, CSV, Markdown)
  // =========================================================================
  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJsonBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "Subscription Autopsy",
      version: 1,
      currency: state.currency,
      hourlyRate: state.hourlyRate,
      annualReturn: state.annualReturn,
      subscriptions: state.subscriptions
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(`subscription-autopsy-${stamp}.json`, JSON.stringify(payload, null, 2), "application/json");
    showToast("Exported JSON backup.");
  }

  function importJsonBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || !Array.isArray(parsed.subscriptions)) {
          throw new Error("Invalid backup structure");
        }
        state = {
          currency: CURRENCIES[parsed.currency] ? parsed.currency : state.currency,
          hourlyRate: Number(parsed.hourlyRate) > 0 ? Number(parsed.hourlyRate) : state.hourlyRate,
          annualReturn: Number.isFinite(Number(parsed.annualReturn)) ? Number(parsed.annualReturn) : state.annualReturn,
          isDemo: false,
          subscriptions: parsed.subscriptions.map(normalizeSubscription)
        };
        saveState();
        renderAll();
        showToast(`Imported ${state.subscriptions.length} subscriptions.`);
      } catch (_err) {
        showToast("Could not import file — invalid JSON backup.");
      }
    };
    reader.readAsText(file);
  }

  function csvCell(val) {
    const str = String(val == null ? "" : val);
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function exportCsv() {
    const headers = [
      "Name", "Status", "Category", "Billing Cycle", "Billed Amount", "Currency",
      "Monthly Equivalent", "Yearly Equivalent", "Life Hours / Year", "10-Yr Compound Cost",
      "Renewal Day", "Renewal Month", "Next Renewal", "Reminder Note"
    ];
    const hourly = Math.max(1, Number(state.hourlyRate) || 1);
    const rows = state.subscriptions.map((s) => {
      const mo = monthlyEquivalent(s.cost, s.cycle);
      const yr = mo * 12;
      const hrs = yr / hourly;
      const fv10 = compoundFutureValue(mo, state.annualReturn, 10);
      const next = getNextRenewalInfo(s).label;
      return [
        s.name,
        s.active ? "Active" : "Simulated Cancel",
        s.category,
        s.cycle,
        s.cost.toFixed(2),
        state.currency,
        mo.toFixed(2),
        yr.toFixed(2),
        hrs.toFixed(2),
        fv10.toFixed(2),
        s.renewalDay,
        s.renewalMonth,
        next,
        s.note
      ].map(csvCell).join(",");
    });

    const csv = [headers.map(csvCell).join(","), ...rows].join("\r\n");
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(`subscription-autopsy-${stamp}.csv`, csv, "text/csv;charset=utf-8");
    showToast("Exported CSV spreadsheet.");
  }

  function buildMarkdownReport() {
    const activeSubs = state.subscriptions.filter((s) => s.active);
    const cutSubs = state.subscriptions.filter((s) => !s.active);
    const hourly = Math.max(1, Number(state.hourlyRate) || 1);

    const activeMo = activeSubs.reduce((sum, s) => sum + monthlyEquivalent(s.cost, s.cycle), 0);
    const activeYr = activeMo * 12;
    const activeHrs = activeYr / hourly;
    const activeFv10 = compoundFutureValue(activeMo, state.annualReturn, 10);

    const lines = [
      `# Subscription Autopsy Report`,
      ``,
      `Generated on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · Currency: **${state.currency}** · After-Tax Rate: **${formatMoney(hourly, 0)}/hr** · Compounding: **${Number(state.annualReturn).toFixed(1)}% APY**`,
      ``,
      `## Executive Summary`,
      ``,
      `- **Active Subscriptions:** ${activeSubs.length}`,
      `- **Monthly Burn:** ${formatMoney(activeMo, 2)} (${formatMoney(activeYr / 365, 2)}/day)`,
      `- **Yearly Total:** ${formatMoney(activeYr, 2)}`,
      `- **Life Hours Worked / Year:** ${activeHrs.toFixed(1)} hrs (${(activeHrs / 8).toFixed(1)} workdays)`,
      `- **10-Year Compound Opportunity Cost:** ${formatMoney(activeFv10, 0)}`,
      ``
    ];

    if (cutSubs.length > 0) {
      const cutMo = cutSubs.reduce((sum, s) => sum + monthlyEquivalent(s.cost, s.cycle), 0);
      const cutYr = cutMo * 12;
      const cutHrs = cutYr / hourly;
      const cutFv10 = compoundFutureValue(cutMo, state.annualReturn, 10);
      lines.push(
        `## What-If Cancel Savings (${cutSubs.length} cut)`,
        ``,
        `- **Monthly Freed:** +${formatMoney(cutMo, 2)}`,
        `- **Yearly Cash Saved:** +${formatMoney(cutYr, 2)}`,
        `- **Life Hours Reclaimed / Year:** +${cutHrs.toFixed(1)} hrs`,
        `- **10-Year Wealth Gained:** +${formatMoney(cutFv10, 0)}`,
        ``
      );
    }

    lines.push(
      `## Full Ledger`,
      ``,
      `| Status | Subscription | Category | Cycle | Monthly | Yearly | 10-Yr Cost | Next Renewal | Note |`,
      `| --- | --- | --- | --- | ---: | ---: | ---: | --- | --- |`
    );

    const sorted = state.subscriptions.slice().sort((a, b) => monthlyEquivalent(b.cost, b.cycle) - monthlyEquivalent(a.cost, a.cycle));
    for (const s of sorted) {
      const mo = monthlyEquivalent(s.cost, s.cycle);
      const yr = mo * 12;
      const fv10 = compoundFutureValue(mo, state.annualReturn, 10);
      const next = getNextRenewalInfo(s).label;
      const safeName = s.name.replace(/\|/g, "/");
      const safeNote = (s.note || "—").replace(/\|/g, "/");
      lines.push(`| ${s.active ? "Active" : "Cut"} | ${safeName} | ${s.category} | ${s.cycle} | ${formatMoney(mo, 2)} | ${formatMoney(yr, 2)} | ${formatMoney(fv10, 0)} | ${next} | ${safeNote} |`);
    }

    return lines.join("\n");
  }

  // =========================================================================
  // Toast & Form Helpers
  // =========================================================================
  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function resetForm() {
    el.subEditId.value = "";
    el.subForm.reset();
    el.subRenewalDay.value = String(new Date().getDate());
    el.subRenewalMonth.value = String(new Date().getMonth() + 1);
    el.formPanelTitle.textContent = "Add Custom Subscription";
    el.btnSubmitSub.textContent = "Add to Autopsy Ledger";
    el.btnCancelEdit.hidden = true;
    syncControls();
    updateFormImpactPreview();
  }

  function startEditSubscription(id) {
    const sub = state.subscriptions.find((s) => s.id === id);
    if (!sub) return;
    el.subEditId.value = sub.id;
    el.subName.value = sub.name;
    el.subCost.value = sub.cost;
    el.subCycle.value = sub.cycle;
    el.subCategory.value = sub.category;
    el.subRenewalDay.value = sub.renewalDay;
    el.subRenewalMonth.value = sub.renewalMonth;
    el.subNote.value = sub.note;
    el.formPanelTitle.textContent = `Edit "${sub.name}"`;
    el.btnSubmitSub.textContent = "Save Changes";
    el.btnCancelEdit.hidden = false;
    syncControls();
    updateFormImpactPreview();
    el.subName.focus();
    el.subName.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function bindEvents() {
    // Currency
    el.currencySelect.addEventListener("change", (e) => {
      state.currency = e.target.value;
      saveState();
      renderAll();
    });

    // Hourly rate input + slider
    const setHourly = (val) => {
      const parsed = Math.max(1, Math.min(10000, Number(val) || 1));
      state.hourlyRate = parsed;
      saveState();
      renderKpisAndWhatIf();
      renderLedger();
      updateFormImpactPreview();
    };

    el.hourlyRateSlider.addEventListener("input", (e) => {
      el.hourlyRateInput.value = e.target.value;
      setHourly(e.target.value);
    });

    el.hourlyRateInput.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      if (v >= 1) {
        el.hourlyRateSlider.value = Math.min(250, Math.max(5, v));
        setHourly(v);
      }
    });

    // Return rate slider
    el.returnRateSlider.addEventListener("input", (e) => {
      state.annualReturn = parseFloat(e.target.value);
      el.returnRateReadout.textContent = `${state.annualReturn.toFixed(1)}%`;
      el.kpiReturnBadge.textContent = `${state.annualReturn.toFixed(1)}% APY`;
      saveState();
      renderKpisAndWhatIf();
      renderLedger();
      updateFormImpactPreview();
    });

    // Demo & Clear
    const clearFresh = () => {
      state.subscriptions = [];
      state.isDemo = false;
      ui.ledgerCategory = "ALL";
      saveState();
      resetForm();
      renderAll();
      showToast("Cleared ledger. Ready for your subscriptions.");
    };

    el.btnClearAll.addEventListener("click", clearFresh);
    el.btnDismissDemo.addEventListener("click", clearFresh);

    el.btnLoadDemo.addEventListener("click", () => {
      state.subscriptions = createDemoSubscriptions();
      state.isDemo = true;
      ui.ledgerCategory = "ALL";
      saveState();
      resetForm();
      renderAll();
      showToast("Loaded realistic demo ledger.");
    });

    // Export dropdown
    el.btnExportToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = el.exportDropdown.classList.toggle("is-open");
      el.btnExportToggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!el.exportDropdown.contains(e.target)) {
        el.exportDropdown.classList.remove("is-open");
        el.btnExportToggle.setAttribute("aria-expanded", "false");
      }
    });

    el.btnExportJSON.addEventListener("click", () => {
      el.exportDropdown.classList.remove("is-open");
      exportJsonBackup();
    });

    el.btnImportJSONTrigger.addEventListener("click", () => {
      el.exportDropdown.classList.remove("is-open");
      el.importFileInput.value = "";
      el.importFileInput.click();
    });

    el.importFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importJsonBackup(file);
    });

    el.btnExportCSV.addEventListener("click", () => {
      el.exportDropdown.classList.remove("is-open");
      exportCsv();
    });

    el.btnExportMD.addEventListener("click", () => {
      el.exportDropdown.classList.remove("is-open");
      el.mdReportTextarea.value = buildMarkdownReport();
      el.mdModal.hidden = false;
    });

    el.btnCloseMdModal.addEventListener("click", () => {
      el.mdModal.hidden = true;
    });

    el.mdModal.addEventListener("click", (e) => {
      if (e.target === el.mdModal) el.mdModal.hidden = true;
    });

    el.btnCopyMd.addEventListener("click", async () => {
      const text = el.mdReportTextarea.value;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Markdown report copied to clipboard.");
      } catch (_err) {
        el.mdReportTextarea.select();
        document.execCommand("copy");
        showToast("Markdown report copied.");
      }
    });

    el.btnDownloadMd.addEventListener("click", () => {
      const stamp = new Date().toISOString().slice(0, 10);
      downloadBlob(`subscription-autopsy-${stamp}.md`, el.mdReportTextarea.value, "text/markdown;charset=utf-8");
      showToast("Downloaded Markdown report.");
    });

    // What-If Banner actions
    el.btnResetWhatIf.addEventListener("click", () => {
      state.subscriptions.forEach((s) => { s.active = true; });
      saveState();
      renderAll();
      showToast("All subscriptions restored to active.");
    });

    el.btnPurgeCut.addEventListener("click", () => {
      const before = state.subscriptions.length;
      state.subscriptions = state.subscriptions.filter((s) => s.active);
      state.isDemo = false;
      const removed = before - state.subscriptions.length;
      saveState();
      renderAll();
      showToast(`Permanently removed ${removed} cut subscription${removed === 1 ? "" : "s"}.`);
    });

    // Presets
    el.presetSearch.addEventListener("input", (e) => {
      ui.presetQuery = e.target.value;
      if (ui.presetsCollapsed) ui.presetsCollapsed = false;
      renderPresets();
    });

    el.btnTogglePresets.addEventListener("click", () => {
      ui.presetsCollapsed = !ui.presetsCollapsed;
      renderPresets();
    });

    el.presetCategoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset-cat]");
      if (!btn) return;
      ui.presetCategory = btn.getAttribute("data-preset-cat");
      renderPresets();
    });

    el.presetsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset-index]");
      if (!btn) return;
      const preset = PRESETS[Number(btn.getAttribute("data-preset-index"))];
      if (!preset) return;

      const now = new Date();
      const newSub = normalizeSubscription({
        name: preset.name,
        cost: preset.cost,
        cycle: preset.cycle,
        category: preset.category,
        renewalDay: now.getDate(),
        renewalMonth: now.getMonth() + 1,
        note: "",
        active: true,
        code: preset.code,
        color: preset.color
      });
      state.subscriptions.unshift(newSub);
      state.isDemo = false;
      saveState();
      renderAll();
      showToast(`Added ${preset.name} (${formatMoney(preset.cost, 2)}).`);
    });

    // Custom Form
    el.subCycle.addEventListener("change", () => {
      syncControls();
      updateFormImpactPreview();
    });

    el.subCost.addEventListener("input", updateFormImpactPreview);
    el.btnCancelEdit.addEventListener("click", resetForm);

    el.subForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = el.subName.value.trim();
      const cost = parseFloat(el.subCost.value);
      if (!name) {
        el.subName.focus();
        showToast("Please enter a subscription name.");
        return;
      }
      if (!Number.isFinite(cost) || cost <= 0) {
        el.subCost.focus();
        showToast("Please enter a valid cost greater than 0.");
        return;
      }

      const editId = el.subEditId.value;
      const payload = {
        name,
        cost,
        cycle: el.subCycle.value,
        category: el.subCategory.value,
        renewalDay: parseInt(el.subRenewalDay.value, 10) || 15,
        renewalMonth: parseInt(el.subRenewalMonth.value, 10) || (new Date().getMonth() + 1),
        note: el.subNote.value.trim()
      };

      if (editId) {
        const idx = state.subscriptions.findIndex((s) => s.id === editId);
        if (idx !== -1) {
          const prev = state.subscriptions[idx];
          state.subscriptions[idx] = normalizeSubscription({
            ...prev,
            ...payload,
            code: prev.name === payload.name ? prev.code : makeMonogram(payload.name),
            color: CATEGORY_META[payload.category] ? CATEGORY_META[payload.category].color : prev.color
          });
          showToast(`Updated ${payload.name}.`);
        }
      } else {
        state.subscriptions.unshift(normalizeSubscription({ ...payload, active: true }));
        showToast(`Added ${payload.name} to ledger.`);
      }

      state.isDemo = false;
      saveState();
      resetForm();
      renderAll();
    });

    // Ledger Search / Filter / Sort / Row Actions
    el.ledgerSearch.addEventListener("input", (e) => {
      ui.ledgerQuery = e.target.value;
      renderLedger();
    });

    el.ledgerCategoryFilter.addEventListener("change", (e) => {
      ui.ledgerCategory = e.target.value;
      renderLedger();
      renderDonutChart();
    });

    el.ledgerSort.addEventListener("change", (e) => {
      ui.ledgerSort = e.target.value;
      renderLedger();
    });

    el.btnResetCategoryFilter.addEventListener("click", () => {
      ui.ledgerCategory = "ALL";
      renderLedger();
      renderDonutChart();
    });

    el.ledgerList.addEventListener("change", (e) => {
      const toggle = e.target.closest("[data-toggle-id]");
      if (!toggle) return;
      const id = toggle.getAttribute("data-toggle-id");
      const sub = state.subscriptions.find((s) => s.id === id);
      if (!sub) return;
      sub.active = toggle.checked;
      saveState();
      renderKpisAndWhatIf();
      renderLedger();
      renderDonutChart();
      renderCashflowChart();
      renderUpcomingTimeline();
    });

    el.ledgerList.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-id]");
      if (editBtn) {
        startEditSubscription(editBtn.getAttribute("data-edit-id"));
        return;
      }
      const delBtn = e.target.closest("[data-delete-id]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-delete-id");
        const target = state.subscriptions.find((s) => s.id === id);
        state.subscriptions = state.subscriptions.filter((s) => s.id !== id);
        state.isDemo = false;
        saveState();
        if (el.subEditId.value === id) resetForm();
        renderAll();
        if (target) showToast(`Removed ${target.name}.`);
      }
    });

    // Donut hover & click-to-filter
    const handleDonutHover = (cat) => {
      ui.hoveredCategory = cat;
      renderDonutChart();
    };

    const handleDonutClick = (cat) => {
      ui.ledgerCategory = ui.ledgerCategory === cat ? "ALL" : cat;
      renderLedger();
      renderDonutChart();
    };

    el.donutSvg.addEventListener("mouseover", (e) => {
      const slice = e.target.closest("[data-donut-cat]");
      if (slice) handleDonutHover(slice.getAttribute("data-donut-cat"));
    });

    el.donutSvg.addEventListener("mouseleave", () => handleDonutHover(null));

    el.donutSvg.addEventListener("click", (e) => {
      const slice = e.target.closest("[data-donut-cat]");
      if (slice) handleDonutClick(slice.getAttribute("data-donut-cat"));
    });

    el.donutLegend.addEventListener("mouseover", (e) => {
      const item = e.target.closest("[data-legend-cat]");
      if (item) handleDonutHover(item.getAttribute("data-legend-cat"));
    });

    el.donutLegend.addEventListener("mouseleave", () => handleDonutHover(null));

    el.donutLegend.addEventListener("click", (e) => {
      const item = e.target.closest("[data-legend-cat]");
      if (item) handleDonutClick(item.getAttribute("data-legend-cat"));
    });

    // 12-Month Cashflow Bar Chart interactive tooltip
    el.cashflowSvg.addEventListener("mousemove", (e) => {
      const group = e.target.closest("[data-cf-index]");
      const buckets = el.cashflowSvg._buckets;
      if (!group || !buckets) {
        el.cashflowTooltip.hidden = true;
        return;
      }
      const b = buckets[Number(group.getAttribute("data-cf-index"))];
      if (!b) return;

      const spikeHtml = b.spikes.length > 0
        ? `<div style="margin-top:4px;color:#F8C6C0;">Spikes: ${b.spikes.map((sp) => `${escapeHtml(sp.name)} (${escapeHtml(formatMoney(sp.cost, 0))})`).join(", ")}</div>`
        : `<div style="margin-top:2px;color:#B8B2A8;">Baseline monthly charges</div>`;

      el.cashflowTooltip.innerHTML = `<strong>${escapeHtml(b.fullLabel)}</strong>: ${escapeHtml(formatMoney(b.total, 2))}${spikeHtml}`;
      el.cashflowTooltip.hidden = false;
    });

    el.cashflowSvg.addEventListener("mouseleave", () => {
      el.cashflowTooltip.hidden = true;
    });

    // Escape key closes modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.mdModal.hidden) {
        el.mdModal.hidden = true;
      }
    });
  }

  // Boot
  function init() {
    cacheDom();
    loadState();
    resetForm();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
