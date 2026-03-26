const monthDefinitions = [
  { id: "2025-07", label: "Jul 2025", revenue: 820000, customers: 1650, newMix: 0.39 },
  { id: "2025-08", label: "Aug 2025", revenue: 860000, customers: 1710, newMix: 0.38 },
  { id: "2025-09", label: "Sep 2025", revenue: 895000, customers: 1755, newMix: 0.37 },
  { id: "2025-10", label: "Oct 2025", revenue: 940000, customers: 1830, newMix: 0.36 },
  { id: "2025-11", label: "Nov 2025", revenue: 1020000, customers: 1940, newMix: 0.35 },
  { id: "2025-12", label: "Dec 2025", revenue: 1080000, customers: 2025, newMix: 0.34 },
  { id: "2026-01", label: "Jan 2026", revenue: 1120000, customers: 2090, newMix: 0.33 },
  { id: "2026-02", label: "Feb 2026", revenue: 1190000, customers: 2210, newMix: 0.32 }
];

const regionDefinitions = [
  {
    name: "North America",
    revenueBase: 0.37,
    revenueSlope: -0.003,
    customerBase: 0.31,
    customerSlope: -0.002,
    newMixShift: -0.03
  },
  {
    name: "EMEA",
    revenueBase: 0.28,
    revenueSlope: 0,
    customerBase: 0.29,
    customerSlope: 0,
    newMixShift: -0.01
  },
  {
    name: "APAC",
    revenueBase: 0.21,
    revenueSlope: 0.004,
    customerBase: 0.25,
    customerSlope: 0.003,
    newMixShift: 0.05
  },
  {
    name: "Latin America",
    revenueBase: 0.14,
    revenueSlope: -0.001,
    customerBase: 0.15,
    customerSlope: -0.001,
    newMixShift: 0.08
  }
];

const channelDefinitions = [
  {
    name: "Direct",
    revenueBase: 0.45,
    revenueSlope: 0.01,
    customerBase: 0.37,
    customerSlope: 0.006,
    newMixShift: -0.02,
    marginBias: 0.03,
    orderFactor: 1.18
  },
  {
    name: "Partner",
    revenueBase: 0.33,
    revenueSlope: -0.006,
    customerBase: 0.3,
    customerSlope: -0.002,
    newMixShift: 0.01,
    marginBias: -0.05,
    orderFactor: 1.08
  },
  {
    name: "Online",
    revenueBase: 0.22,
    revenueSlope: -0.004,
    customerBase: 0.33,
    customerSlope: -0.004,
    newMixShift: 0.05,
    marginBias: 0.01,
    orderFactor: 1.26
  }
];

const categoryDefinitions = [
  {
    name: "Enterprise Suite",
    revenueBase: 0.39,
    revenueSlope: -0.004,
    customerBase: 0.28,
    customerSlope: -0.002,
    newMixShift: -0.02,
    margin: 0.41,
    orderFactor: 1.05
  },
  {
    name: "Growth Cloud",
    revenueBase: 0.31,
    revenueSlope: 0.008,
    customerBase: 0.35,
    customerSlope: 0.006,
    newMixShift: 0.04,
    margin: 0.48,
    orderFactor: 1.22
  },
  {
    name: "Services",
    revenueBase: 0.18,
    revenueSlope: -0.002,
    customerBase: 0.22,
    customerSlope: -0.002,
    newMixShift: -0.03,
    margin: 0.3,
    orderFactor: 1.1
  },
  {
    name: "Add-ons",
    revenueBase: 0.12,
    revenueSlope: -0.002,
    customerBase: 0.15,
    customerSlope: -0.002,
    newMixShift: 0.03,
    margin: 0.58,
    orderFactor: 1.36
  }
];

const state = {
  region: "All Regions"
};

const salesData = buildSalesData();

const regionFilter = document.querySelector("#region-filter");
const controlCaption = document.querySelector("#control-caption");
const viewStatus = document.querySelector("#view-status");
const heroHighlights = document.querySelector("#hero-highlights");
const kpiGrid = document.querySelector("#kpi-grid");
const revenueCaption = document.querySelector("#revenue-caption");
const revenueChart = document.querySelector("#revenue-chart");
const revenueSummary = document.querySelector("#revenue-summary");
const revenueData = document.querySelector("#revenue-data");
const customerChart = document.querySelector("#customer-chart");
const customerSummary = document.querySelector("#customer-summary");
const customerData = document.querySelector("#customer-data");
const regionTableCaption = document.querySelector("#region-table-caption");
const regionTable = document.querySelector("#region-table");
const channelDrivers = document.querySelector("#channel-drivers");
const categoryDrivers = document.querySelector("#category-drivers");
const insightGrid = document.querySelector("#insight-grid");

initialize();

function initialize() {
  populateRegionFilter();
  regionFilter.addEventListener("change", (event) => {
    state.region = event.target.value;
    renderDashboard();
  });
  renderDashboard();
}

function populateRegionFilter() {
  const options = ["All Regions", ...regionDefinitions.map((region) => region.name)];
  regionFilter.innerHTML = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");
}

function renderDashboard() {
  const filteredRecords =
    state.region === "All Regions"
      ? salesData
      : salesData.filter((record) => record.region === state.region);

  const monthlySummary = summarizeBy(filteredRecords, "monthLabel", monthDefinitions.map((month) => month.label));
  const overallSummary = buildOverallSummary(filteredRecords, monthlySummary);
  const regionalSummary = buildRegionalSummary(filteredRecords);
  const channelSummary = buildDimensionSummary(filteredRecords, "channel");
  const categorySummary = buildDimensionSummary(filteredRecords, "category");

  controlCaption.textContent =
    state.region === "All Regions"
      ? "Showing the full portfolio across July 2025 to February 2026."
      : `Showing the ${state.region} view across July 2025 to February 2026.`;
  viewStatus.textContent = buildViewStatus(overallSummary, regionalSummary);
  regionTableCaption.textContent =
    state.region === "All Regions"
      ? "Revenue, growth, and gross profit by region across the full portfolio."
      : `Revenue, growth, and gross profit for ${state.region} from July 2025 through February 2026.`;

  heroHighlights.innerHTML = buildHeroHighlights(overallSummary, channelSummary, categorySummary);
  kpiGrid.innerHTML = buildKpiCards(overallSummary);
  revenueCaption.textContent = `Revenue climbed ${formatPercent(overallSummary.growth)} over the period.`;
  revenueChart.innerHTML = buildRevenueChart(monthlySummary);
  revenueSummary.textContent = buildRevenueSummary(monthlySummary);
  revenueData.innerHTML = buildRevenueDataTable(monthlySummary);
  customerChart.innerHTML = buildCustomerChart(monthlySummary);
  customerSummary.textContent = buildCustomerSummary(monthlySummary);
  customerData.innerHTML = buildCustomerDataTable(monthlySummary);
  regionTable.innerHTML = buildRegionRows(regionalSummary);
  channelDrivers.innerHTML = buildDriverCards(channelSummary, "teal");
  categoryDrivers.innerHTML = buildDriverCards(categorySummary, "accent");
  insightGrid.innerHTML = buildInsights(
    overallSummary,
    regionalSummary,
    channelSummary,
    categorySummary
  );
}

function buildSalesData() {
  return monthDefinitions.flatMap((month, index) => {
    const regionRevenueWeights = normalizeWeights(regionDefinitions, "revenueBase", "revenueSlope", index);
    const regionCustomerWeights = normalizeWeights(regionDefinitions, "customerBase", "customerSlope", index);
    const channelRevenueWeights = normalizeWeights(channelDefinitions, "revenueBase", "revenueSlope", index);
    const channelCustomerWeights = normalizeWeights(channelDefinitions, "customerBase", "customerSlope", index);
    const categoryRevenueWeights = normalizeWeights(categoryDefinitions, "revenueBase", "revenueSlope", index);
    const categoryCustomerWeights = normalizeWeights(categoryDefinitions, "customerBase", "customerSlope", index);

    return regionDefinitions.flatMap((region) =>
      channelDefinitions.flatMap((channel) =>
        categoryDefinitions.map((category) => {
          const revenue =
            month.revenue *
            regionRevenueWeights.get(region.name) *
            channelRevenueWeights.get(channel.name) *
            categoryRevenueWeights.get(category.name);

          const customers =
            month.customers *
            regionCustomerWeights.get(region.name) *
            channelCustomerWeights.get(channel.name) *
            categoryCustomerWeights.get(category.name);

          const newMix = clamp(
            month.newMix + region.newMixShift + channel.newMixShift + category.newMixShift,
            0.18,
            0.62
          );

          const newCustomers = customers * newMix;
          const returningCustomers = customers - newCustomers;
          const orders = customers * channel.orderFactor * category.orderFactor;
          const grossProfit = revenue * clamp(category.margin + channel.marginBias, 0.18, 0.72);

          return {
            month: month.id,
            monthLabel: month.label,
            region: region.name,
            channel: channel.name,
            category: category.name,
            revenue,
            customers,
            newCustomers,
            returningCustomers,
            orders,
            grossProfit
          };
        })
      )
    );
  });
}

function normalizeWeights(items, baseKey, slopeKey, step) {
  const rawWeights = items.map((item) => Math.max(item[baseKey] + item[slopeKey] * step, 0.01));
  const total = rawWeights.reduce((sum, value) => sum + value, 0);
  return new Map(items.map((item, index) => [item.name, rawWeights[index] / total]));
}

function summarizeBy(records, key, order) {
  const grouped = new Map(
    order.map((value) => [
      value,
      { key: value, revenue: 0, customers: 0, newCustomers: 0, returningCustomers: 0, orders: 0, grossProfit: 0 }
    ])
  );

  records.forEach((record) => {
    const bucket = grouped.get(record[key]);
    if (!bucket) {
      return;
    }

    bucket.revenue += record.revenue;
    bucket.customers += record.customers;
    bucket.newCustomers += record.newCustomers;
    bucket.returningCustomers += record.returningCustomers;
    bucket.orders += record.orders;
    bucket.grossProfit += record.grossProfit;
  });

  return Array.from(grouped.values());
}

function buildOverallSummary(records, monthlySummary) {
  const totalRevenue = sum(records, "revenue");
  const totalCustomers = sum(records, "customers");
  const totalOrders = sum(records, "orders");
  const totalProfit = sum(records, "grossProfit");
  const firstMonthRevenue = monthlySummary[0].revenue;
  const lastMonthRevenue = monthlySummary[monthlySummary.length - 1].revenue;
  const growth = firstMonthRevenue === 0 ? 0 : (lastMonthRevenue - firstMonthRevenue) / firstMonthRevenue;
  const returningRate = totalCustomers === 0 ? 0 : sum(records, "returningCustomers") / totalCustomers;
  const averageDealSize = totalCustomers === 0 ? 0 : totalRevenue / totalCustomers;
  const averageOrderValue = totalOrders === 0 ? 0 : totalRevenue / totalOrders;

  return {
    totalRevenue,
    totalCustomers,
    totalOrders,
    totalProfit,
    growth,
    returningRate,
    averageDealSize,
    averageOrderValue,
    months: monthlySummary
  };
}

function buildRegionalSummary(records) {
  const regionNames = [...new Set(records.map((record) => record.region))];

  return regionNames
    .map((regionName) => {
      const recordsForRegion = records.filter((record) => record.region === regionName);
      const monthlySummary = summarizeBy(
        recordsForRegion,
        "monthLabel",
        monthDefinitions.map((month) => month.label)
      );
      const revenue = sum(recordsForRegion, "revenue");
      const customers = sum(recordsForRegion, "customers");
      const grossProfit = sum(recordsForRegion, "grossProfit");
      const growth =
        monthlySummary[0].revenue === 0
          ? 0
          : (monthlySummary[monthlySummary.length - 1].revenue - monthlySummary[0].revenue) /
            monthlySummary[0].revenue;

      return {
        region: regionName,
        revenue,
        customers,
        growth,
        grossProfit,
        averageDealSize: customers === 0 ? 0 : revenue / customers
      };
    })
    .sort((left, right) => right.revenue - left.revenue);
}

function buildDimensionSummary(records, key) {
  const grouped = new Map();

  records.forEach((record) => {
    if (!grouped.has(record[key])) {
      grouped.set(record[key], { name: record[key], revenue: 0, grossProfit: 0 });
    }

    const bucket = grouped.get(record[key]);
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

function buildHeroHighlights(overallSummary, channelSummary, categorySummary) {
  const topChannel = channelSummary[0];
  const topCategory = categorySummary[0];

  return [
    {
      metric: formatCurrencyCompact(overallSummary.totalRevenue),
      detail: `${formatPercent(overallSummary.growth)} revenue growth across the period`
    },
    {
      metric: formatPercent(topChannel.share),
      detail: `${topChannel.name} is the leading channel contribution`
    },
    {
      metric: formatPercent(overallSummary.returningRate),
      detail: `${topCategory.name} leads the mix while returning customers dominate`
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
      title: "Total Revenue",
      value: formatCurrencyCompact(overallSummary.totalRevenue),
      subtitle: "Combined sales value across the selected portfolio.",
      tone: "accent"
    },
    {
      title: "Period Growth",
      value: formatPercent(overallSummary.growth),
      subtitle: "Change from the first month in view to the latest month.",
      tone: "teal"
    },
    {
      title: "Customer Volume",
      value: formatNumberCompact(overallSummary.totalCustomers),
      subtitle: `${formatPercent(overallSummary.returningRate)} of customers are returning accounts.`,
      tone: "gold"
    },
    {
      title: "Average Deal Size",
      value: formatCurrencyCompact(overallSummary.averageDealSize),
      subtitle: `${formatCurrencyCompact(overallSummary.averageOrderValue)} average revenue per order.`,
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
        <line x1="${padding.left}" x2="${width - padding.right}" y1="${y}" y2="${y}" stroke="rgba(19,36,54,0.11)" stroke-dasharray="4 8" />
        <text x="${padding.left - 10}" y="${y + 4}" text-anchor="end" fill="#5f6f7c" font-size="12">${formatCurrencyAxis(value)}</text>
      </g>
    `;
  });

  const labels = points
    .map(
      (point) => `
        <g>
          <text x="${point.x}" y="${height - 14}" text-anchor="middle" fill="#5f6f7c" font-size="12">${point.key.replace(" 20", " '")}</text>
          <circle cx="${point.x}" cy="${point.y}" r="5" fill="#fffaf1" stroke="#d85d41" stroke-width="3" />
        </g>
      `
    )
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="revenue-chart-title revenue-chart-desc">
      <title id="revenue-chart-title">Monthly revenue line chart</title>
      <desc id="revenue-chart-desc">Revenue rises from ${formatCurrency(firstMonth.revenue)} in ${firstMonth.key} to ${formatCurrency(lastMonth.revenue)} in ${lastMonth.key}. The highest month is ${peakMonth.key} at ${formatCurrency(peakMonth.revenue)}.</desc>
      <defs>
        <linearGradient id="revenueFill" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(180,71,45,0.34)" />
          <stop offset="100%" stop-color="rgba(180,71,45,0.04)" />
        </linearGradient>
      </defs>
      ${gridLines.join("")}
      <path d="${areaPath}" fill="url(#revenueFill)"></path>
      <path d="${linePath}" fill="none" stroke="#b4472d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${labels}
    </svg>
  `;
}

function buildCustomerChart(monthlySummary) {
  const width = 720;
  const height = 320;
  const padding = { top: 26, right: 18, bottom: 46, left: 56 };
  const maxTotal = Math.max(...monthlySummary.map((month) => month.customers));
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const barWidth = Math.min(54, chartWidth / monthlySummary.length - 18);

  const bars = monthlySummary
    .map((month, index) => {
      const x = padding.left + (chartWidth / monthlySummary.length) * index + 16;
      const newHeight = (month.newCustomers / maxTotal) * chartHeight;
      const returningHeight = (month.returningCustomers / maxTotal) * chartHeight;
      const baseY = height - padding.bottom;
      const returningY = baseY - returningHeight;
      const newY = returningY - newHeight;

      return `
        <g>
          <rect x="${x}" y="${returningY}" width="${barWidth}" height="${returningHeight}" rx="12" fill="url(#returningPattern)" stroke="#0f665d" stroke-width="1.5"></rect>
          <rect x="${x}" y="${newY}" width="${barWidth}" height="${newHeight}" rx="12" fill="url(#newPattern)" stroke="#b4472d" stroke-width="1.5"></rect>
          <text x="${x + barWidth / 2}" y="${height - 14}" text-anchor="middle" fill="#5f6f7c" font-size="12">${month.key.replace(" 20", " '")}</text>
        </g>
      `;
    })
    .join("");

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = padding.top + ratio * chartHeight;
    const value = Math.round(maxTotal - ratio * maxTotal);

    return `
      <g>
        <line x1="${padding.left}" x2="${width - padding.right}" y1="${y}" y2="${y}" stroke="rgba(19,36,54,0.11)" stroke-dasharray="4 8" />
        <text x="${padding.left - 10}" y="${y + 4}" text-anchor="end" fill="#5f6f7c" font-size="12">${formatNumberCompact(value)}</text>
      </g>
    `;
  });

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="customer-chart-title customer-chart-desc">
      <title id="customer-chart-title">New and returning customer stacked bar chart</title>
      <desc id="customer-chart-desc">Each month shows total customers split into new and returning segments. Returning customers make up the larger share throughout the period.</desc>
      <defs>
        <pattern id="newPattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#f6d1c8"></rect>
          <rect width="3" height="8" fill="#b4472d"></rect>
        </pattern>
        <pattern id="returningPattern" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#d3ece8"></rect>
          <circle cx="2" cy="2" r="1.4" fill="#0f665d"></circle>
          <circle cx="6" cy="6" r="1.4" fill="#0f665d"></circle>
        </pattern>
      </defs>
      ${gridLines.join("")}
      ${bars}
    </svg>
  `;
}

function buildRegionRows(regionalSummary) {
  return regionalSummary
    .map(
      (item) => `
        <tr>
          <th scope="row">${item.region}</th>
          <td>${formatCurrencyCompact(item.revenue)}</td>
          <td><span class="growth-pill">${formatPercent(item.growth)}</span></td>
          <td>${formatNumberCompact(item.customers)}</td>
          <td>${formatCurrencyCompact(item.averageDealSize)}</td>
          <td>${formatCurrencyCompact(item.grossProfit)}</td>
        </tr>
      `
    )
    .join("");
}

function buildDriverCards(summary, tone) {
  return summary
    .map(
      (item) => `
        <article class="driver-item" data-tone="${tone}" role="listitem" aria-label="${item.name}: ${formatPercent(item.share)} share, ${formatCurrencyCompact(item.revenue)} revenue, ${formatCurrencyCompact(item.grossProfit)} gross profit.">
          <header>
            <strong>${item.name}</strong>
            <span>${formatPercent(item.share)}</span>
          </header>
          <div class="driver-track">
            <span style="width: ${Math.max(item.share * 100, 4)}%"></span>
          </div>
          <p>${formatCurrencyCompact(item.revenue)} in revenue and ${formatCurrencyCompact(item.grossProfit)} in gross profit.</p>
        </article>
      `
    )
    .join("");
}

function buildInsights(overallSummary, regionalSummary, channelSummary, categorySummary) {
  const topRegion = regionalSummary[0];
  const fastestRegion = [...regionalSummary].sort((left, right) => right.growth - left.growth)[0];
  const topChannel = channelSummary[0];
  const topCategory = categorySummary[0];

  const insights = [
    {
      title: "Anchor Market",
      metric: `${topRegion.region} | ${formatCurrencyCompact(topRegion.revenue)}`,
      body: `${topRegion.region} contributes the largest revenue footprint, making it the strongest base for retention, upsell, and account expansion programs.`,
      tone: "ink"
    },
    {
      title: "Fastest Growth Pocket",
      metric: `${fastestRegion.region} | ${formatPercent(fastestRegion.growth)}`,
      body: `${fastestRegion.region} is growing fastest over the period, which points to momentum worth supporting with targeted pipeline and enablement investment.`,
      tone: "teal"
    },
    {
      title: "Go-To-Market Lever",
      metric: `${topChannel.name} | ${formatPercent(topChannel.share)}`,
      body: `${topChannel.name} generates the biggest revenue share, signaling that the current sales motion is working best when buyers engage through this channel mix.`,
      tone: "accent"
    },
    {
      title: "Product Opportunity",
      metric: `${topCategory.name} | ${formatCurrencyCompact(topCategory.grossProfit)}`,
      body: `${topCategory.name} delivers the strongest gross profit pool, making it the clearest category to prioritize for strategic campaigns and cross-sell plays.`,
      tone: "gold"
    }
  ];

  if (state.region !== "All Regions") {
    insights[0] = {
      title: "Regional Revenue Outlook",
      metric: `${state.region} | ${formatPercent(overallSummary.growth)}`,
      body: `${state.region} grew ${formatPercent(overallSummary.growth)} from July 2025 to February 2026, confirming a healthy revenue trajectory in this market.`,
      tone: "ink"
    };

    insights[1] = {
      title: "Customer Quality Signal",
      metric: `${formatPercent(overallSummary.returningRate)} returning`,
      body: `Returning customers account for the majority of this region's customer base, which supports a strategy built on renewal strength and expansion revenue.`,
      tone: "teal"
    };
  }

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

function buildViewStatus(overallSummary, regionalSummary) {
  const regionCount = regionalSummary.length;
  const regionLabel = regionCount === 1 ? "1 region" : `${regionCount} regions`;
  const scopeLabel = state.region === "All Regions" ? "all regions" : state.region;

  return `Dashboard updated for ${scopeLabel}. The current view covers ${regionLabel}, ${formatCurrencyCompact(
    overallSummary.totalRevenue
  )} in revenue, and ${formatNumberCompact(overallSummary.totalCustomers)} customers.`;
}

function buildRevenueSummary(monthlySummary) {
  const firstMonth = monthlySummary[0];
  const lastMonth = monthlySummary[monthlySummary.length - 1];
  const peakMonth = monthlySummary.reduce((best, month) => (month.revenue > best.revenue ? month : best), monthlySummary[0]);
  const lowMonth = monthlySummary.reduce((best, month) => (month.revenue < best.revenue ? month : best), monthlySummary[0]);
  const growth = firstMonth.revenue === 0 ? 0 : (lastMonth.revenue - firstMonth.revenue) / firstMonth.revenue;

  return `${peakMonth.key} records the highest revenue at ${formatCurrency(
    peakMonth.revenue
  )}, while ${lowMonth.key} is the lowest at ${formatCurrency(
    lowMonth.revenue
  )}. The period ends ${formatPercent(growth)} above the opening month.`;
}

function buildCustomerSummary(monthlySummary) {
  const latestMonth = monthlySummary[monthlySummary.length - 1];
  const peakNewMonth = monthlySummary.reduce(
    (best, month) => (month.newCustomers > best.newCustomers ? month : best),
    monthlySummary[0]
  );
  const returningShare =
    latestMonth.customers === 0 ? 0 : latestMonth.returningCustomers / latestMonth.customers;

  return `${peakNewMonth.key} has the strongest new-customer month at ${formatNumber(
    peakNewMonth.newCustomers
  )}. In ${latestMonth.key}, total customers reach ${formatNumber(
    latestMonth.customers
  )}, with ${formatPercent(returningShare)} returning customers.`;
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
          <th scope="col">Revenue</th>
          <th scope="col">MoM change</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function buildCustomerDataTable(monthlySummary) {
  const rows = monthlySummary
    .map(
      (month) => `
        <tr>
          <th scope="row">${month.key}</th>
          <td>${formatNumber(month.newCustomers)}</td>
          <td>${formatNumber(month.returningCustomers)}</td>
          <td>${formatNumber(month.customers)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <table class="mini-table">
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">New</th>
          <th scope="col">Returning</th>
          <th scope="col">Total</th>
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
