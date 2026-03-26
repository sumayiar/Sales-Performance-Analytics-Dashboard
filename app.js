const monthDefinitions = [
  { id: "2025-10", label: "Oct 2025", shortLabel: "Oct '25", revenueFactor: 0.97, trafficFactor: 0.98 },
  { id: "2025-11", label: "Nov 2025", shortLabel: "Nov '25", revenueFactor: 1.02, trafficFactor: 1.01 },
  { id: "2025-12", label: "Dec 2025", shortLabel: "Dec '25", revenueFactor: 1.16, trafficFactor: 1.08 },
  { id: "2026-01", label: "Jan 2026", shortLabel: "Jan '26", revenueFactor: 0.9, trafficFactor: 0.94 },
  { id: "2026-02", label: "Feb 2026", shortLabel: "Feb '26", revenueFactor: 0.95, trafficFactor: 0.97 },
  { id: "2026-03", label: "Mar 2026", shortLabel: "Mar '26", revenueFactor: 1.08, trafficFactor: 1.05 }
];

const storeDefinitions = [
  {
    name: "Starbucks at Moynihan Train Hall",
    borough: "Manhattan",
    neighborhood: "Penn District",
    format: "Commuter coffeehouse",
    story: "Captures Amtrak, NJ Transit, and LIRR spillover from early-morning commuter traffic.",
    revenueBase: 178000,
    growthSlope: 0.016,
    revenuePattern: [0.99, 1.02, 1.1, 0.92, 0.96, 1.05],
    trafficBase: 22800,
    trafficSlope: 0.01,
    trafficPattern: [1, 1.01, 1.08, 0.93, 0.97, 1.04],
    repeatBase: 0.66,
    repeatSlope: 0.003,
    morningShare: 0.64,
    afternoonShare: 0.24,
    weekendShare: 0.22,
    margin: 0.26,
    menuMix: {
      "Espresso drinks": 0.37,
      "Cold coffee": 0.24,
      "Breakfast & sandwiches": 0.21,
      Pastries: 0.08,
      "Signature desserts": 0.04,
      "Retail & bottled": 0.06
    }
  },
  {
    name: "Magnolia Bakery at Moynihan Train Hall",
    borough: "Manhattan",
    neighborhood: "Penn District",
    format: "Dessert bakery",
    story: "Turns station foot traffic into higher-ticket bakery purchases led by banana pudding and treat gifting.",
    revenueBase: 148000,
    growthSlope: 0.03,
    revenuePattern: [1.02, 1.08, 1.23, 0.88, 0.92, 1.14],
    trafficBase: 11200,
    trafficSlope: 0.018,
    trafficPattern: [1, 1.03, 1.16, 0.89, 0.93, 1.12],
    repeatBase: 0.43,
    repeatSlope: 0.005,
    morningShare: 0.19,
    afternoonShare: 0.56,
    weekendShare: 0.39,
    margin: 0.38,
    menuMix: {
      "Espresso drinks": 0.08,
      "Cold coffee": 0.06,
      "Breakfast & sandwiches": 0.05,
      Pastries: 0.21,
      "Signature desserts": 0.52,
      "Retail & bottled": 0.08
    }
  },
  {
    name: "Daily Provisions Union Square",
    borough: "Manhattan",
    neighborhood: "Union Square",
    format: "Bakery cafe",
    story: "Balances breakfast lines with lunch and pastry repeat visits from students, shoppers, and office workers.",
    revenueBase: 132000,
    growthSlope: 0.022,
    revenuePattern: [0.98, 1.03, 1.16, 0.91, 0.95, 1.06],
    trafficBase: 13200,
    trafficSlope: 0.012,
    trafficPattern: [0.99, 1.01, 1.08, 0.93, 0.97, 1.04],
    repeatBase: 0.57,
    repeatSlope: 0.003,
    morningShare: 0.49,
    afternoonShare: 0.31,
    weekendShare: 0.31,
    margin: 0.31,
    menuMix: {
      "Espresso drinks": 0.18,
      "Cold coffee": 0.09,
      "Breakfast & sandwiches": 0.36,
      Pastries: 0.23,
      "Signature desserts": 0.08,
      "Retail & bottled": 0.06
    }
  },
  {
    name: "Birch Coffee Flatiron",
    borough: "Manhattan",
    neighborhood: "Flatiron",
    format: "Neighborhood cafe",
    story: "Office-heavy weekday business with a strong regular base and modest weekend softness.",
    revenueBase: 114000,
    growthSlope: 0.014,
    revenuePattern: [0.98, 1.01, 1.09, 0.9, 0.95, 1.03],
    trafficBase: 14600,
    trafficSlope: 0.007,
    trafficPattern: [0.99, 1, 1.05, 0.92, 0.96, 1.02],
    repeatBase: 0.61,
    repeatSlope: 0.002,
    morningShare: 0.55,
    afternoonShare: 0.22,
    weekendShare: 0.24,
    margin: 0.29,
    menuMix: {
      "Espresso drinks": 0.34,
      "Cold coffee": 0.22,
      "Breakfast & sandwiches": 0.18,
      Pastries: 0.15,
      "Signature desserts": 0.04,
      "Retail & bottled": 0.07
    }
  },
  {
    name: "Devocion Williamsburg",
    borough: "Brooklyn",
    neighborhood: "Williamsburg",
    format: "Destination cafe",
    story: "Weekend and social traffic lift premium drink sales, especially when neighborhood footfall picks up.",
    revenueBase: 125000,
    growthSlope: 0.026,
    revenuePattern: [1.01, 1.03, 1.12, 0.95, 0.99, 1.09],
    trafficBase: 11800,
    trafficSlope: 0.016,
    trafficPattern: [1, 1.02, 1.09, 0.95, 0.98, 1.08],
    repeatBase: 0.48,
    repeatSlope: 0.004,
    morningShare: 0.38,
    afternoonShare: 0.36,
    weekendShare: 0.46,
    margin: 0.33,
    menuMix: {
      "Espresso drinks": 0.28,
      "Cold coffee": 0.25,
      "Breakfast & sandwiches": 0.12,
      Pastries: 0.18,
      "Signature desserts": 0.06,
      "Retail & bottled": 0.11
    }
  },
  {
    name: "Partners Coffee Long Island City",
    borough: "Queens",
    neighborhood: "Long Island City",
    format: "Roastery cafe",
    story: "A steadier all-day mix supported by remote-work customers and neighborhood regulars.",
    revenueBase: 108000,
    growthSlope: 0.021,
    revenuePattern: [0.99, 1.02, 1.11, 0.93, 0.96, 1.07],
    trafficBase: 12100,
    trafficSlope: 0.011,
    trafficPattern: [0.99, 1.01, 1.06, 0.94, 0.97, 1.05],
    repeatBase: 0.54,
    repeatSlope: 0.003,
    morningShare: 0.43,
    afternoonShare: 0.29,
    weekendShare: 0.34,
    margin: 0.3,
    menuMix: {
      "Espresso drinks": 0.27,
      "Cold coffee": 0.24,
      "Breakfast & sandwiches": 0.16,
      Pastries: 0.14,
      "Signature desserts": 0.05,
      "Retail & bottled": 0.14
    }
  }
];

const comparisonStoreNames = [
  "Starbucks at Moynihan Train Hall",
  "Magnolia Bakery at Moynihan Train Hall"
];

const state = {
  borough: "All NYC"
};

const cafeData = buildCafeData();

const boroughFilter = document.querySelector("#borough-filter");
const controlCaption = document.querySelector("#control-caption");
const viewStatus = document.querySelector("#view-status");
const heroHighlights = document.querySelector("#hero-highlights");
const kpiGrid = document.querySelector("#kpi-grid");
const revenueCaption = document.querySelector("#revenue-caption");
const revenueChart = document.querySelector("#revenue-chart");
const revenueSummary = document.querySelector("#revenue-summary");
const revenueData = document.querySelector("#revenue-data");
const trafficChart = document.querySelector("#traffic-chart");
const trafficSummary = document.querySelector("#traffic-summary");
const trafficData = document.querySelector("#traffic-data");
const storeTableCaption = document.querySelector("#store-table-caption");
const storeTable = document.querySelector("#store-table");
const menuDriverLabel = document.querySelector("#menu-driver-label");
const locationDriverLabel = document.querySelector("#location-driver-label");
const menuDrivers = document.querySelector("#menu-drivers");
const locationDrivers = document.querySelector("#location-drivers");
const comparisonGrid = document.querySelector("#comparison-grid");
const comparisonTakeaway = document.querySelector("#comparison-takeaway");
const insightGrid = document.querySelector("#insight-grid");

initialize();

function initialize() {
  populateBoroughFilter();
  boroughFilter.addEventListener("change", (event) => {
    state.borough = event.target.value;
    renderDashboard();
  });
  renderDashboard();
}

function populateBoroughFilter() {
  const options = ["All NYC", ...new Set(storeDefinitions.map((store) => store.borough))];
  boroughFilter.innerHTML = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");
}

function renderDashboard() {
  const filteredRecords =
    state.borough === "All NYC"
      ? cafeData
      : cafeData.filter((record) => record.borough === state.borough);

  const monthlySummary = summarizeByMonth(filteredRecords);
  const overallSummary = buildOverallSummary(filteredRecords, monthlySummary);
  const storeSummary = buildStoreSummary(filteredRecords);
  const menuSummary = buildMenuSummary(filteredRecords);
  const locationSummary = buildLocationSummary(filteredRecords);
  const comparisonSummary = buildComparisonSummary();
  const insights = buildInsights(
    overallSummary,
    storeSummary,
    menuSummary,
    locationSummary,
    comparisonSummary
  );

  controlCaption.textContent =
    state.borough === "All NYC"
      ? "Showing the full NYC cafe portfolio from October 2025 through March 2026."
      : `Showing ${state.borough} storefronts from October 2025 through March 2026.`;
  viewStatus.textContent = buildViewStatus(overallSummary, storeSummary);
  storeTableCaption.textContent =
    state.borough === "All NYC"
      ? "Six-month modeled revenue, growth, and ticket metrics across all NYC storefronts."
      : `Six-month modeled revenue, growth, and ticket metrics for ${state.borough} storefronts.`;
  menuDriverLabel.textContent = "Best-selling menu categories";
  locationDriverLabel.textContent =
    state.borough === "All NYC" ? "Borough contribution" : `${state.borough} neighborhood mix`;

  heroHighlights.innerHTML = buildHeroHighlights(overallSummary, storeSummary, comparisonSummary);
  kpiGrid.innerHTML = buildKpiCards(overallSummary);
  revenueCaption.textContent = `Sales finish ${formatPercent(overallSummary.growth)} above ${monthDefinitions[0].label}.`;
  revenueChart.innerHTML = buildRevenueChart(monthlySummary);
  revenueSummary.textContent = buildRevenueSummary(monthlySummary, storeSummary);
  revenueData.innerHTML = buildRevenueDataTable(monthlySummary);
  trafficChart.innerHTML = buildTrafficChart(monthlySummary);
  trafficSummary.textContent = buildTrafficSummary(monthlySummary, comparisonSummary);
  trafficData.innerHTML = buildTrafficDataTable(monthlySummary);
  storeTable.innerHTML = buildStoreRows(storeSummary);
  menuDrivers.innerHTML = buildDriverCards(menuSummary, "accent");
  locationDrivers.innerHTML = buildDriverCards(locationSummary, "sage");
  comparisonGrid.innerHTML = buildComparisonCards(comparisonSummary);
  comparisonTakeaway.textContent = comparisonSummary.takeaway;
  insightGrid.innerHTML = buildInsightCards(insights);
}

function buildCafeData() {
  return monthDefinitions.flatMap((month, index) =>
    storeDefinitions.map((store) => {
      const revenue = roundCurrency(
        store.revenueBase * month.revenueFactor * store.revenuePattern[index] * (1 + store.growthSlope * index)
      );
      const tickets = roundCount(
        store.trafficBase * month.trafficFactor * store.trafficPattern[index] * (1 + store.trafficSlope * index)
      );
      const repeatRate = clamp(store.repeatBase + store.repeatSlope * index, 0.34, 0.82);
      const repeatVisits = roundCount(tickets * repeatRate);
      const weekendVisits = roundCount(tickets * store.weekendShare);
      const morningVisits = roundCount(tickets * store.morningShare);
      const afternoonVisits = roundCount(tickets * store.afternoonShare);
      const grossProfit = roundCurrency(revenue * store.margin);

      return {
        month: month.id,
        monthLabel: month.label,
        monthShort: month.shortLabel,
        store: store.name,
        borough: store.borough,
        neighborhood: store.neighborhood,
        format: store.format,
        story: store.story,
        revenue,
        tickets,
        repeatVisits,
        weekendVisits,
        morningVisits,
        afternoonVisits,
        grossProfit,
        margin: store.margin,
        menuMix: store.menuMix
      };
    })
  );
}

function summarizeByMonth(records) {
  const grouped = new Map(
    monthDefinitions.map((month) => [
      month.label,
      {
        key: month.label,
        shortLabel: month.shortLabel,
        revenue: 0,
        tickets: 0,
        repeatVisits: 0,
        weekendVisits: 0,
        morningVisits: 0,
        afternoonVisits: 0,
        grossProfit: 0
      }
    ])
  );

  records.forEach((record) => {
    const bucket = grouped.get(record.monthLabel);
    if (!bucket) {
      return;
    }

    bucket.revenue += record.revenue;
    bucket.tickets += record.tickets;
    bucket.repeatVisits += record.repeatVisits;
    bucket.weekendVisits += record.weekendVisits;
    bucket.morningVisits += record.morningVisits;
    bucket.afternoonVisits += record.afternoonVisits;
    bucket.grossProfit += record.grossProfit;
  });

  return Array.from(grouped.values());
}

function buildOverallSummary(records, monthlySummary) {
  const totalRevenue = sum(records, "revenue");
  const totalTickets = sum(records, "tickets");
  const totalProfit = sum(records, "grossProfit");
  const firstMonthRevenue = monthlySummary[0].revenue;
  const lastMonthRevenue = monthlySummary[monthlySummary.length - 1].revenue;
  const growth = firstMonthRevenue === 0 ? 0 : (lastMonthRevenue - firstMonthRevenue) / firstMonthRevenue;
  const repeatRate = totalTickets === 0 ? 0 : sum(records, "repeatVisits") / totalTickets;
  const weekendShare = totalTickets === 0 ? 0 : sum(records, "weekendVisits") / totalTickets;
  const avgTicket = totalTickets === 0 ? 0 : totalRevenue / totalTickets;
  const grossMargin = totalRevenue === 0 ? 0 : totalProfit / totalRevenue;
  const morningShare = totalTickets === 0 ? 0 : sum(records, "morningVisits") / totalTickets;
  const afternoonShare = totalTickets === 0 ? 0 : sum(records, "afternoonVisits") / totalTickets;

  return {
    totalRevenue,
    totalTickets,
    totalProfit,
    growth,
    repeatRate,
    weekendShare,
    avgTicket,
    grossMargin,
    morningShare,
    afternoonShare,
    months: monthlySummary
  };
}

function buildStoreSummary(records) {
  const storeNames = [...new Set(records.map((record) => record.store))];

  return storeNames
    .map((storeName) => {
      const recordsForStore = records.filter((record) => record.store === storeName);
      const monthlySummary = summarizeByMonth(recordsForStore);
      const storeMeta = storeDefinitions.find((store) => store.name === storeName);
      const revenue = sum(recordsForStore, "revenue");
      const tickets = sum(recordsForStore, "tickets");
      const repeatRate = tickets === 0 ? 0 : sum(recordsForStore, "repeatVisits") / tickets;
      const growth =
        monthlySummary[0].revenue === 0
          ? 0
          : (monthlySummary[monthlySummary.length - 1].revenue - monthlySummary[0].revenue) /
            monthlySummary[0].revenue;

      return {
        store: storeName,
        borough: storeMeta.borough,
        neighborhood: storeMeta.neighborhood,
        format: storeMeta.format,
        story: storeMeta.story,
        revenue,
        tickets,
        growth,
        repeatRate,
        avgTicket: tickets === 0 ? 0 : revenue / tickets,
        grossProfit: sum(recordsForStore, "grossProfit"),
        weekendShare: tickets === 0 ? 0 : sum(recordsForStore, "weekendVisits") / tickets,
        morningShare: tickets === 0 ? 0 : sum(recordsForStore, "morningVisits") / tickets,
        afternoonShare: tickets === 0 ? 0 : sum(recordsForStore, "afternoonVisits") / tickets
      };
    })
    .sort((left, right) => right.revenue - left.revenue);
}

function buildMenuSummary(records) {
  const grouped = new Map(
    Object.keys(storeDefinitions[0].menuMix).map((category) => [category, { name: category, revenue: 0, grossProfit: 0 }])
  );

  records.forEach((record) => {
    Object.entries(record.menuMix).forEach(([category, share]) => {
      const bucket = grouped.get(category);
      bucket.revenue += record.revenue * share;
      bucket.grossProfit += record.grossProfit * share;
    });
  });

  const totalRevenue = sum(records, "revenue");

  return Array.from(grouped.values())
    .map((item) => ({
      ...item,
      share: totalRevenue === 0 ? 0 : item.revenue / totalRevenue
    }))
    .sort((left, right) => right.revenue - left.revenue);
}

function buildLocationSummary(records) {
  const groupingKey = state.borough === "All NYC" ? "borough" : "neighborhood";
  const grouped = new Map();

  records.forEach((record) => {
    if (!grouped.has(record[groupingKey])) {
      grouped.set(record[groupingKey], { name: record[groupingKey], revenue: 0, grossProfit: 0 });
    }

    const bucket = grouped.get(record[groupingKey]);
    bucket.revenue += record.revenue;
    bucket.grossProfit += record.grossProfit;
  });

  const totalRevenue = sum(records, "revenue");

  return Array.from(grouped.values())
    .map((item) => ({
      ...item,
      share: totalRevenue === 0 ? 0 : item.revenue / totalRevenue
    }))
    .sort((left, right) => right.revenue - left.revenue);
}

function buildComparisonSummary() {
  const cards = comparisonStoreNames.map((storeName, index) => {
    const recordsForStore = cafeData.filter((record) => record.store === storeName);
    const monthlySummary = summarizeByMonth(recordsForStore);
    const revenue = sum(recordsForStore, "revenue");
    const tickets = sum(recordsForStore, "tickets");
    const repeatRate = tickets === 0 ? 0 : sum(recordsForStore, "repeatVisits") / tickets;
    const morningShare = tickets === 0 ? 0 : sum(recordsForStore, "morningVisits") / tickets;
    const afternoonShare = tickets === 0 ? 0 : sum(recordsForStore, "afternoonVisits") / tickets;
    const grossMargin = revenue === 0 ? 0 : sum(recordsForStore, "grossProfit") / revenue;
    const bestMonth = monthlySummary.reduce(
      (best, month) => (month.revenue > best.revenue ? month : best),
      monthlySummary[0]
    );
    const meta = storeDefinitions.find((store) => store.name === storeName);

    return {
      tone: index === 0 ? "accent" : "berry",
      name: storeName,
      format: meta.format,
      story: meta.story,
      revenue,
      tickets,
      avgTicket: tickets === 0 ? 0 : revenue / tickets,
      repeatRate,
      morningShare,
      afternoonShare,
      grossMargin,
      bestMonth: bestMonth.key,
      trafficPattern: morningShare >= afternoonShare ? "Morning rush" : "After-work rush"
    };
  });

  const [starbucks, magnolia] = cards;
  const combinedTickets = starbucks.tickets + magnolia.tickets;
  const trafficLeadShare = combinedTickets === 0 ? 0 : starbucks.tickets / combinedTickets;
  const avgTicketLift =
    starbucks.avgTicket === 0 ? 0 : (magnolia.avgTicket - starbucks.avgTicket) / starbucks.avgTicket;

  return {
    cards,
    avgTicketLift,
    takeaway: `Starbucks at Moynihan wins the volume game, handling ${formatPercent(
      trafficLeadShare
    )} of the pair's visits through an all-day commuter flow. Magnolia converts fewer visits into richer baskets, with an average ticket ${formatPercent(
      avgTicketLift
    )} above Starbucks and a dessert-led margin profile that turns the station into an impulse-treat stop, not just a caffeine stop.`
  };
}

function buildInsights(overallSummary, storeSummary, menuSummary, locationSummary, comparisonSummary) {
  const topStore = storeSummary[0];
  const fastestStore = [...storeSummary].sort((left, right) => right.growth - left.growth)[0];
  const topMenu = menuSummary[0];
  const topLocation = locationSummary[0];

  return [
    {
      title: "Anchor Counter",
      metric: `${topStore.store} | ${formatCurrencyCompact(topStore.revenue)}`,
      body: `${topStore.store} sets the pace for the current view, so staffing, queue design, and attach-rate experiments here will move the portfolio fastest.`,
      tone: "ink"
    },
    {
      title: "Fastest Grower",
      metric: `${fastestStore.store} | ${formatPercent(fastestStore.growth)}`,
      body: `${fastestStore.store} is growing quickest over the six-month window, which suggests more headroom for local activations, seasonal drops, and social amplification.`,
      tone: "sage"
    },
    {
      title: "Menu Signal",
      metric: `${topMenu.name} | ${formatPercent(topMenu.share)}`,
      body: `${topMenu.name} drives the biggest share of modeled sales, so menu design should protect that category while using pastries and desserts as ticket-building companions.`,
      tone: "accent"
    },
    {
      title: "NYC Read",
      metric: `${topLocation.name} | ${formatCurrencyCompact(topLocation.revenue)}`,
      body: `${comparisonSummary.takeaway} In the broader view, ${topLocation.name} is where the strongest modeled revenue pool sits right now.`,
      tone: "berry"
    }
  ];
}

function buildHeroHighlights(overallSummary, storeSummary, comparisonSummary) {
  const topStore = storeSummary[0];

  return [
    {
      metric: formatCurrencyCompact(overallSummary.totalRevenue),
      detail: "Illustrative six-month cafe sales in the current NYC view"
    },
    {
      metric: formatCurrencyCompact(topStore.revenue),
      detail: `${topStore.store} is the leading storefront in scope`
    },
    {
      metric: formatPercent(comparisonSummary.avgTicketLift),
      detail: "Magnolia's average ticket sits above Starbucks at Moynihan"
    }
  ]
    .map(
      (item) => `
        <article class="highlight-chip" role="listitem" aria-label="${item.detail}">
          <strong>${item.metric}</strong>
          <span>${item.detail}</span>
        </article>
      `
    )
    .join("");
}

function buildKpiCards(overallSummary) {
  const cards = [
    {
      title: "Total Cafe Sales",
      value: formatCurrencyCompact(overallSummary.totalRevenue),
      subtitle: "Combined modeled sales across the shops currently in view.",
      tone: "accent"
    },
    {
      title: "Period Growth",
      value: formatPercent(overallSummary.growth),
      subtitle: "Change from October 2025 to March 2026.",
      tone: "sage"
    },
    {
      title: "Guest Visits",
      value: formatNumberCompact(overallSummary.totalTickets),
      subtitle: `${formatPercent(overallSummary.repeatRate)} of visits come from returning guests.`,
      tone: "berry"
    },
    {
      title: "Average Ticket",
      value: formatCurrency(overallSummary.avgTicket),
      subtitle: `${formatPercent(overallSummary.weekendShare)} of visits land on weekends.`,
      tone: "ink"
    }
  ];

  return cards
    .map(
      (card) => `
        <article class="kpi-card" data-tone="${card.tone}" role="listitem" aria-label="${card.title}: ${card.value}. ${card.subtitle}">
          <p class="kpi-title">${card.title}</p>
          <strong class="kpi-value">${card.value}</strong>
          <p class="kpi-subtitle">${card.subtitle}</p>
        </article>
      `
    )
    .join("");
}

function buildRevenueChart(monthlySummary) {
  const width = 720;
  const height = 320;
  const padding = { top: 26, right: 26, bottom: 44, left: 56 };
  const values = monthlySummary.map((month) => month.revenue);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = monthlySummary.map((month, index) => {
    const x = padding.left + (chartWidth / (monthlySummary.length - 1)) * index;
    const normalized = maxValue === minValue ? 0.5 : (month.revenue - minValue) / (maxValue - minValue);
    const y = padding.top + chartHeight - normalized * chartHeight;

    return { ...month, x, y };
  });

  const linePath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;
  const firstMonth = monthlySummary[0];
  const lastMonth = monthlySummary[monthlySummary.length - 1];
  const peakMonth = monthlySummary.reduce((best, month) => (month.revenue > best.revenue ? month : best), monthlySummary[0]);
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = padding.top + ratio * chartHeight;
    const value = maxValue - ratio * (maxValue - minValue);

    return `
      <g>
        <line x1="${padding.left}" x2="${width - padding.right}" y1="${y}" y2="${y}" stroke="rgba(45,31,23,0.11)" stroke-dasharray="4 8" />
        <text x="${padding.left - 10}" y="${y + 4}" text-anchor="end" fill="#6a564a" font-size="12">${formatCurrencyAxis(value)}</text>
      </g>
    `;
  });

  const labels = points
    .map(
      (point) => `
        <g>
          <text x="${point.x}" y="${height - 14}" text-anchor="middle" fill="#6a564a" font-size="12">${point.shortLabel}</text>
          <circle cx="${point.x}" cy="${point.y}" r="5" fill="#fffaf5" stroke="#8a5731" stroke-width="3" />
        </g>
      `
    )
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="revenue-chart-title revenue-chart-desc">
      <title id="revenue-chart-title">Monthly NYC cafe sales line chart</title>
      <desc id="revenue-chart-desc">Sales rise from ${formatCurrency(firstMonth.revenue)} in ${firstMonth.key} to ${formatCurrency(lastMonth.revenue)} in ${lastMonth.key}. The highest month is ${peakMonth.key} at ${formatCurrency(peakMonth.revenue)}.</desc>
      <defs>
        <linearGradient id="revenueFill" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(138,87,49,0.34)" />
          <stop offset="100%" stop-color="rgba(138,87,49,0.04)" />
        </linearGradient>
      </defs>
      ${gridLines.join("")}
      <path d="${areaPath}" fill="url(#revenueFill)"></path>
      <path d="${linePath}" fill="none" stroke="#8a5731" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${labels}
    </svg>
  `;
}

function buildTrafficChart(monthlySummary) {
  const width = 720;
  const height = 320;
  const padding = { top: 26, right: 18, bottom: 46, left: 56 };
  const maxTotal = Math.max(...monthlySummary.map((month) => month.tickets));
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const barWidth = Math.min(54, chartWidth / monthlySummary.length - 18);

  const bars = monthlySummary
    .map((month, index) => {
      const x = padding.left + (chartWidth / monthlySummary.length) * index + 16;
      const morningHeight = (month.morningVisits / maxTotal) * chartHeight;
      const afternoonHeight = (month.afternoonVisits / maxTotal) * chartHeight;
      const baseY = height - padding.bottom;
      const morningY = baseY - morningHeight;
      const afternoonY = morningY - afternoonHeight;

      return `
        <g>
          <rect x="${x}" y="${morningY}" width="${barWidth}" height="${morningHeight}" rx="12" fill="url(#morningPattern)" stroke="#8a5731" stroke-width="1.5"></rect>
          <rect x="${x}" y="${afternoonY}" width="${barWidth}" height="${afternoonHeight}" rx="12" fill="url(#afternoonPattern)" stroke="#a34d46" stroke-width="1.5"></rect>
          <text x="${x + barWidth / 2}" y="${height - 14}" text-anchor="middle" fill="#6a564a" font-size="12">${month.shortLabel}</text>
        </g>
      `;
    })
    .join("");

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = padding.top + ratio * chartHeight;
    const value = Math.round(maxTotal - ratio * maxTotal);

    return `
      <g>
        <line x1="${padding.left}" x2="${width - padding.right}" y1="${y}" y2="${y}" stroke="rgba(45,31,23,0.11)" stroke-dasharray="4 8" />
        <text x="${padding.left - 10}" y="${y + 4}" text-anchor="end" fill="#6a564a" font-size="12">${formatNumberCompact(value)}</text>
      </g>
    `;
  });

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="traffic-chart-title traffic-chart-desc">
      <title id="traffic-chart-title">Morning rush and after-work cafe visits</title>
      <desc id="traffic-chart-desc">Each month stacks morning visits and after-work visits. Morning demand remains the larger share, while later visits swell around holiday and treat-heavy periods.</desc>
      <defs>
        <pattern id="morningPattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#f0d9be"></rect>
          <rect width="3" height="8" fill="#8a5731"></rect>
        </pattern>
        <pattern id="afternoonPattern" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#f5d3cf"></rect>
          <circle cx="2" cy="2" r="1.4" fill="#a34d46"></circle>
          <circle cx="6" cy="6" r="1.4" fill="#a34d46"></circle>
        </pattern>
      </defs>
      ${gridLines.join("")}
      ${bars}
    </svg>
  `;
}

function buildStoreRows(storeSummary) {
  return storeSummary
    .map(
      (item) => `
        <tr>
          <th scope="row">${item.store}</th>
          <td>${item.neighborhood}</td>
          <td><span class="store-format">${item.format}</span></td>
          <td>${formatCurrencyCompact(item.revenue)}</td>
          <td><span class="growth-pill">${formatPercent(item.growth)}</span></td>
          <td>${formatCurrency(item.avgTicket)}</td>
          <td><span class="repeat-pill">${formatPercent(item.repeatRate)}</span></td>
        </tr>
      `
    )
    .join("");
}

function buildDriverCards(summary, tone) {
  return summary
    .map(
      (item) => `
        <article class="driver-item" data-tone="${tone}" role="listitem" aria-label="${item.name}: ${formatPercent(item.share)} share, ${formatCurrencyCompact(item.revenue)} sales, ${formatCurrencyCompact(item.grossProfit)} profit.">
          <header>
            <strong>${item.name}</strong>
            <span>${formatPercent(item.share)}</span>
          </header>
          <div class="driver-track">
            <span style="width: ${Math.max(item.share * 100, 4)}%"></span>
          </div>
          <p>${formatCurrencyCompact(item.revenue)} in sales and ${formatCurrencyCompact(item.grossProfit)} in gross profit.</p>
        </article>
      `
    )
    .join("");
}

function buildComparisonCards(comparisonSummary) {
  return comparisonSummary.cards
    .map(
      (item) => `
        <article class="comparison-card" data-tone="${item.tone}" role="listitem">
          <p class="comparison-label">${item.format}</p>
          <h3>${item.name}</h3>
          <p class="comparison-body">${item.story}</p>
          <div class="comparison-stats">
            <div class="comparison-stat">
              <span>Sales</span>
              <strong>${formatCurrencyCompact(item.revenue)}</strong>
            </div>
            <div class="comparison-stat">
              <span>Avg ticket</span>
              <strong>${formatCurrency(item.avgTicket)}</strong>
            </div>
            <div class="comparison-stat">
              <span>Repeat share</span>
              <strong>${formatPercent(item.repeatRate)}</strong>
            </div>
            <div class="comparison-stat">
              <span>Peak pattern</span>
              <strong>${item.trafficPattern}</strong>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function buildInsightCards(insights) {
  return insights
    .map(
      (insight) => `
        <article class="insight-card" data-tone="${insight.tone}" role="listitem">
          <p class="section-label">${insight.title}</p>
          <strong class="insight-metric">${insight.metric}</strong>
          <p class="insight-body">${insight.body}</p>
        </article>
      `
    )
    .join("");
}

function buildViewStatus(overallSummary, storeSummary) {
  const scopeLabel = state.borough === "All NYC" ? "all NYC storefronts" : `${state.borough} storefronts`;
  const storeLabel = storeSummary.length === 1 ? "1 shop" : `${storeSummary.length} shops`;

  return `Dashboard updated for ${scopeLabel}. The current view covers ${storeLabel}, ${formatCurrencyCompact(
    overallSummary.totalRevenue
  )} in sales, and ${formatNumberCompact(overallSummary.totalTickets)} guest visits.`;
}

function buildRevenueSummary(monthlySummary, storeSummary) {
  const peakMonth = monthlySummary.reduce((best, month) => (month.revenue > best.revenue ? month : best), monthlySummary[0]);
  const lowMonth = monthlySummary.reduce((best, month) => (month.revenue < best.revenue ? month : best), monthlySummary[0]);
  const topStore = storeSummary[0];

  return `${peakMonth.key} is the strongest sales month at ${formatCurrency(
    peakMonth.revenue
  )}, while ${lowMonth.key} is the softest at ${formatCurrency(
    lowMonth.revenue
  )}. ${topStore.store} anchors the current view with the largest storefront revenue base.`;
}

function buildTrafficSummary(monthlySummary, comparisonSummary) {
  const totalMorning = sum(monthlySummary, "morningVisits");
  const totalAfternoon = sum(monthlySummary, "afternoonVisits");
  const morningShare = totalMorning + totalAfternoon === 0 ? 0 : totalMorning / (totalMorning + totalAfternoon);
  const peakAfternoonMonth = monthlySummary.reduce(
    (best, month) => (month.afternoonVisits > best.afternoonVisits ? month : best),
    monthlySummary[0]
  );

  return `${formatPercent(morningShare)} of tracked visits happen during the morning rush. ${
    peakAfternoonMonth.key
  } has the largest after-work crowd, and the Moynihan comparison reinforces the pattern: Starbucks is commute-led, while Magnolia leans later in the day.`;
}

function buildRevenueDataTable(monthlySummary) {
  const rows = monthlySummary
    .map((month, index) => {
      const previousRevenue = index === 0 ? null : monthlySummary[index - 1].revenue;
      const monthOverMonth =
        previousRevenue === null || previousRevenue === 0
          ? "Baseline"
          : formatPercent((month.revenue - previousRevenue) / previousRevenue);

      return `
        <tr>
          <th scope="row">${month.key}</th>
          <td>${formatCurrency(month.revenue)}</td>
          <td>${monthOverMonth}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <table class="mini-table">
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Sales</th>
          <th scope="col">MoM change</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function buildTrafficDataTable(monthlySummary) {
  const rows = monthlySummary
    .map(
      (month) => `
        <tr>
          <th scope="row">${month.key}</th>
          <td>${formatNumber(month.morningVisits)}</td>
          <td>${formatNumber(month.afternoonVisits)}</td>
          <td>${formatNumber(month.tickets)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <table class="mini-table">
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Morning rush</th>
          <th scope="col">After-work</th>
          <th scope="col">Total visits</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function sum(records, key) {
  return records.reduce((total, record) => total + record[key], 0);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function roundCurrency(value) {
  return Math.round(value);
}

function roundCount(value) {
  return Math.round(value);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function formatCurrencyCompact(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function formatCurrencyAxis(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value) {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1
  }).format(value);
}

function formatNumberCompact(value) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }).format(value);
}
