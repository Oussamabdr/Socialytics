const fallbackData = [
  {
    periode: "2026-01",
    annonceur: "Nike",
    pub: "Pub Nike 1",
    categorieContenu: "Gaming",
    createur: "CreatorA",
    action: "Click",
    profil: "Gamer",
    pays: "Algerie",
    ville: "Alger",
    tempsVisionnage: 120,
    revenu: 5.0
  },
  {
    periode: "2026-01",
    annonceur: "Coca-Cola",
    pub: "Pub Coke 1",
    categorieContenu: "Live",
    createur: "CreatorB",
    action: "Skip",
    profil: "Streamer",
    pays: "Algerie",
    ville: "Oran",
    tempsVisionnage: 60,
    revenu: 2.0
  },
  {
    periode: "2026-02",
    annonceur: "Samsung",
    pub: "Pub Samsung 1",
    categorieContenu: "Challenge",
    createur: "CreatorC",
    action: "React",
    profil: "Viewer",
    pays: "Algerie",
    ville: "Constantine",
    tempsVisionnage: 90,
    revenu: 3.5
  },
  {
    periode: "2026-03",
    annonceur: "Nike",
    pub: "Pub Nike 1",
    categorieContenu: "Live",
    createur: "CreatorB",
    action: "Click",
    profil: "Gamer",
    pays: "France",
    ville: "Paris",
    tempsVisionnage: 150,
    revenu: 6.0
  },
  {
    periode: "2026-04",
    annonceur: "Adidas",
    pub: "Pub Adidas 1",
    categorieContenu: "Challenge",
    createur: "CreatorC",
    action: "Skip",
    profil: "Influencer",
    pays: "USA",
    ville: "New York",
    tempsVisionnage: 45,
    revenu: 1.5
  },
  {
    periode: "2026-01",
    annonceur: "Coca-Cola",
    pub: "Pub Coke 1",
    categorieContenu: "Gaming",
    createur: "CreatorA",
    action: "React",
    profil: "Gamer",
    pays: "Algerie",
    ville: "Alger",
    tempsVisionnage: 80,
    revenu: 2.8
  },
  {
    periode: "2026-02",
    annonceur: "Samsung",
    pub: "Pub Samsung 1",
    categorieContenu: "Live",
    createur: "CreatorB",
    action: "Click",
    profil: "Streamer",
    pays: "Algerie",
    ville: "Oran",
    tempsVisionnage: 200,
    revenu: 7.0
  },
  {
    periode: "2026-03",
    annonceur: "Adidas",
    pub: "Pub Adidas 1",
    categorieContenu: "Challenge",
    createur: "CreatorC",
    action: "Skip",
    profil: "Viewer",
    pays: "Algerie",
    ville: "Constantine",
    tempsVisionnage: 30,
    revenu: 1.0
  },
  {
    periode: "2026-04",
    annonceur: "Nike",
    pub: "Pub Nike 1",
    categorieContenu: "Gaming",
    createur: "CreatorA",
    action: "Click",
    profil: "Gamer",
    pays: "France",
    ville: "Paris",
    tempsVisionnage: 170,
    revenu: 6.5
  },
  {
    periode: "2026-01",
    annonceur: "Coca-Cola",
    pub: "Pub Coke 1",
    categorieContenu: "Live",
    createur: "CreatorB",
    action: "React",
    profil: "Influencer",
    pays: "USA",
    ville: "New York",
    tempsVisionnage: 95,
    revenu: 3.2
  },
  {
    periode: "2026-05",
    annonceur: "Intel",
    pub: "Pub Intel 1",
    categorieContenu: "Esports",
    createur: "CreatorD",
    action: "Click",
    profil: "Viewer",
    pays: "UK",
    ville: "London",
    tempsVisionnage: 210,
    revenu: 8.2
  },
  {
    periode: "2026-05",
    annonceur: "Red Bull",
    pub: "Pub RedBull 1",
    categorieContenu: "Esports",
    createur: "CreatorD",
    action: "Skip",
    profil: "Gamer",
    pays: "Canada",
    ville: "Montreal",
    tempsVisionnage: 40,
    revenu: 1.1
  },
  {
    periode: "2026-06",
    annonceur: "Sony",
    pub: "Pub Sony 1",
    categorieContenu: "Podcast",
    createur: "CreatorE",
    action: "Click",
    profil: "Streamer",
    pays: "Germany",
    ville: "Berlin",
    tempsVisionnage: 155,
    revenu: 6.9
  },
  {
    periode: "2026-07",
    annonceur: "Nike",
    pub: "Pub Nike 2",
    categorieContenu: "Gaming",
    createur: "CreatorF",
    action: "React",
    profil: "Influencer",
    pays: "France",
    ville: "Paris",
    tempsVisionnage: 70,
    revenu: 2.4
  },
  {
    periode: "2026-08",
    annonceur: "Coca-Cola",
    pub: "Pub Coke 2",
    categorieContenu: "Live",
    createur: "CreatorG",
    action: "Click",
    profil: "Viewer",
    pays: "USA",
    ville: "New York",
    tempsVisionnage: 190,
    revenu: 7.8
  },
  {
    periode: "2026-09",
    annonceur: "Adidas",
    pub: "Pub Adidas 2",
    categorieContenu: "Challenge",
    createur: "CreatorC",
    action: "Skip",
    profil: "Gamer",
    pays: "Algerie",
    ville: "Alger",
    tempsVisionnage: 55,
    revenu: 1.7
  },
  {
    periode: "2026-06",
    annonceur: "Intel",
    pub: "Pub Intel 1",
    categorieContenu: "Esports",
    createur: "CreatorD",
    action: "Click",
    profil: "Viewer",
    pays: "UK",
    ville: "London",
    tempsVisionnage: 130,
    revenu: 4.9
  },
  {
    periode: "2026-07",
    annonceur: "Red Bull",
    pub: "Pub RedBull 1",
    categorieContenu: "Podcast",
    createur: "CreatorE",
    action: "React",
    profil: "Streamer",
    pays: "Germany",
    ville: "Berlin",
    tempsVisionnage: 95,
    revenu: 3.3
  },
  {
    periode: "2026-08",
    annonceur: "Sony",
    pub: "Pub Sony 1",
    categorieContenu: "Gaming",
    createur: "CreatorF",
    action: "Click",
    profil: "Viewer",
    pays: "Canada",
    ville: "Montreal",
    tempsVisionnage: 220,
    revenu: 9.1
  },
  {
    periode: "2026-09",
    annonceur: "Nike",
    pub: "Pub Nike 2",
    categorieContenu: "Live",
    createur: "CreatorG",
    action: "Skip",
    profil: "Influencer",
    pays: "France",
    ville: "Paris",
    tempsVisionnage: 60,
    revenu: 2.1
  },
  {
    periode: "2026-05",
    annonceur: "Samsung",
    pub: "Pub Samsung 1",
    categorieContenu: "Challenge",
    createur: "CreatorC",
    action: "Click",
    profil: "Gamer",
    pays: "France",
    ville: "Paris",
    tempsVisionnage: 180,
    revenu: 6.8
  },
  {
    periode: "2026-06",
    annonceur: "Coca-Cola",
    pub: "Pub Coke 2",
    categorieContenu: "Gaming",
    createur: "CreatorA",
    action: "Skip",
    profil: "Streamer",
    pays: "Algerie",
    ville: "Oran",
    tempsVisionnage: 45,
    revenu: 1.3
  },
  {
    periode: "2026-07",
    annonceur: "Samsung",
    pub: "Pub Samsung 1",
    categorieContenu: "Live",
    createur: "CreatorB",
    action: "React",
    profil: "Viewer",
    pays: "Algerie",
    ville: "Constantine",
    tempsVisionnage: 100,
    revenu: 3.9
  },
  {
    periode: "2026-08",
    annonceur: "Adidas",
    pub: "Pub Adidas 2",
    categorieContenu: "Esports",
    createur: "CreatorD",
    action: "Click",
    profil: "Viewer",
    pays: "UK",
    ville: "London",
    tempsVisionnage: 210,
    revenu: 8.4
  },
  {
    periode: "2026-09",
    annonceur: "Nike",
    pub: "Pub Nike 1",
    categorieContenu: "Gaming",
    createur: "CreatorA",
    action: "Click",
    profil: "Streamer",
    pays: "Canada",
    ville: "Montreal",
    tempsVisionnage: 195,
    revenu: 7.1
  }
  
];

let data = [...fallbackData];

const filters = {
  periode: "All",
  categorieContenu: "All",
  action: "All",
  annonceur: "All",
  profil: "All",
  topX: 5
};

const charts = {};

const selectPeriod = document.getElementById("filter-period");
const selectCategory = document.getElementById("filter-category");
const selectAction = document.getElementById("filter-action");
const selectAdvertiser = document.getElementById("filter-advertiser");
const selectProfile = document.getElementById("filter-profile");
const topXInput = document.getElementById("filter-topx");
const topXValue = document.getElementById("topx-value");

function uniqueValues(key) {
  return [...new Set(data.map((row) => row[key]))];
}

function fillSelect(select, values) {
  select.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = "Tous";
  select.appendChild(allOption);
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function applyFilters() {
  return data.filter((row) => {
    return (
      (filters.periode === "All" || row.periode === filters.periode) &&
      (filters.categorieContenu === "All" || row.categorieContenu === filters.categorieContenu) &&
      (filters.action === "All" || row.action === filters.action) &&
      (filters.annonceur === "All" || row.annonceur === filters.annonceur) &&
      (filters.profil === "All" || row.profil === filters.profil)
    );
  });
}

function sum(rows, key) {
  return rows.reduce((total, row) => total + row[key], 0);
}

function count(rows) {
  return rows.length;
}

function groupBy(rows, key) {
  return rows.reduce((acc, row) => {
    acc[row[key]] = acc[row[key]] || [];
    acc[row[key]].push(row);
    return acc;
  }, {});
}

function updateKpis(rows) {
  const interactions = count(rows);
  const clicks = rows.filter((row) => row.action === "Click").length;
  const clickRate = interactions === 0 ? 0 : (clicks / interactions) * 100;
  const totalWatch = sum(rows, "tempsVisionnage");
  const totalRevenue = sum(rows, "revenu");

  document.getElementById("kpi-interactions").textContent = interactions.toLocaleString();
  document.getElementById("kpi-click-rate").textContent = `${clickRate.toFixed(1)}%`;
  document.getElementById("kpi-watch").textContent = `${totalWatch.toLocaleString()} min`;
  document.getElementById("kpi-revenue").textContent = `${totalRevenue.toFixed(2)} $`;
}

function updateTable(rows) {
  const body = document.getElementById("table-body");
  body.innerHTML = "";
  rows.slice(0, 10).forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.periode}</td>
      <td>${row.annonceur}</td>
      <td>${row.categorieContenu}</td>
      <td>${row.createur}</td>
      <td>${row.action}</td>
      <td>${row.profil}</td>
      <td>${row.tempsVisionnage} min</td>
      <td>${row.revenu.toFixed(2)} $</td>
    `;
    body.appendChild(tr);
  });
}

function updateChart(chart, labels, values, label) {
  chart.data.labels = labels;
  chart.data.datasets[0].data = values;
  chart.data.datasets[0].label = label;
  chart.update();
}

function buildCharts() {
  charts.action = new Chart(document.getElementById("chart-action"), {
    type: "doughnut",
    data: {
      labels: [],
      datasets: [
        {
          data: [],
          backgroundColor: ["#ef6c2c", "#158f7b", "#f2b705"],
          borderWidth: 0
        }
      ]
    },
    options: {
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });

  charts.period = new Chart(document.getElementById("chart-period"), {
    type: "bar",
    data: {
      labels: [],
      datasets: [
        {
          label: "Interactions",
          data: [],
          backgroundColor: "rgba(21, 143, 123, 0.7)"
        }
      ]
    },
    options: {
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true }
      }
    }
  });

  charts.creators = new Chart(document.getElementById("chart-creators"), {
    type: "bar",
    data: {
      labels: [],
      datasets: [
        {
          label: "Clicks",
          data: [],
          backgroundColor: "rgba(239, 108, 44, 0.7)"
        }
      ]
    },
    options: {
      indexAxis: "y",
      scales: {
        x: { beginAtZero: true }
      }
    }
  });

  charts.watch = new Chart(document.getElementById("chart-watch"), {
    type: "bar",
    data: {
      labels: [],
      datasets: [
        {
          label: "Minutes",
          data: [],
          backgroundColor: "rgba(242, 183, 5, 0.7)"
        }
      ]
    },
    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  charts.revenue = new Chart(document.getElementById("chart-revenue"), {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Revenu",
          data: [],
          borderColor: "#1b1b1f",
          backgroundColor: "rgba(27, 27, 31, 0.15)",
          tension: 0.35,
          fill: true
        }
      ]
    },
    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

function updateCharts(rows) {
  const actionGroups = groupBy(rows, "action");
  updateChart(
    charts.action,
    Object.keys(actionGroups),
    Object.values(actionGroups).map((group) => group.length),
    "Interactions"
  );

  const periodGroups = groupBy(rows, "periode");
  const periodLabels = Object.keys(periodGroups).sort();
  updateChart(
    charts.period,
    periodLabels,
    periodLabels.map((label) => periodGroups[label].length),
    "Interactions"
  );

  const clickRows = rows.filter((row) => row.action === "Click");
  const creatorGroups = groupBy(clickRows, "createur");
  const creatorTotals = Object.keys(creatorGroups).map((creator) => ({
    creator,
    clicks: creatorGroups[creator].length
  }));
  creatorTotals.sort((a, b) => b.clicks - a.clicks);
  const topCreators = creatorTotals.slice(0, filters.topX);
  updateChart(
    charts.creators,
    topCreators.map((item) => item.creator),
    topCreators.map((item) => item.clicks),
    "Clicks"
  );

  const watchGroups = groupBy(rows, "annonceur");
  const watchLabels = Object.keys(watchGroups);
  updateChart(
    charts.watch,
    watchLabels,
    watchLabels.map((label) => sum(watchGroups[label], "tempsVisionnage")),
    "Minutes"
  );

  const revenueGroups = groupBy(rows, "annonceur");
  const revenueLabels = Object.keys(revenueGroups);
  updateChart(
    charts.revenue,
    revenueLabels,
    revenueLabels.map((label) => sum(revenueGroups[label], "revenu")),
    "Revenu"
  );
}

function refreshDashboard() {
  const rows = applyFilters();
  updateKpis(rows);
  updateCharts(rows);
  updateTable(rows);
}

function initFilters() {
  fillSelect(selectPeriod, uniqueValues("periode"));
  fillSelect(selectCategory, uniqueValues("categorieContenu"));
  fillSelect(selectAction, uniqueValues("action"));
  fillSelect(selectAdvertiser, uniqueValues("annonceur"));
  fillSelect(selectProfile, uniqueValues("profil"));
}

function bindEvents() {
  selectPeriod.addEventListener("change", (event) => {
    filters.periode = event.target.value;
    refreshDashboard();
  });

  selectCategory.addEventListener("change", (event) => {
    filters.categorieContenu = event.target.value;
    refreshDashboard();
  });

  selectAction.addEventListener("change", (event) => {
    filters.action = event.target.value;
    refreshDashboard();
  });

  selectAdvertiser.addEventListener("change", (event) => {
    filters.annonceur = event.target.value;
    refreshDashboard();
  });

  selectProfile.addEventListener("change", (event) => {
    filters.profil = event.target.value;
    refreshDashboard();
  });

  topXInput.addEventListener("input", (event) => {
    filters.topX = Number(event.target.value);
    topXValue.textContent = filters.topX;
    refreshDashboard();
  });
}

async function loadData() {
  try {
    const response = await fetch("/api/interactions");
    if (!response.ok) {
      throw new Error("api_error");
    }
    const rows = await response.json();
    return rows.map((row) => ({
      periode: row.Periode,
      annonceur: row.NomAnnonceur,
      pub: row.NomPub,
      categorieContenu: row.CategorieContenu,
      createur: row.NomCreateur,
      action: row.TypeAction,
      profil: row.ProfilMembre,
      pays: row.Pays,
      ville: row.Ville,
      tempsVisionnage: Number(row.TempsVisionnage || 0),
      revenu: Number(row.Revenu || 0)
    }));
  } catch (error) {
    return [...fallbackData];
  }
}

async function init() {
  data = await loadData();
  initFilters();
  bindEvents();
  buildCharts();
  refreshDashboard();

  if (window.mermaid) {
    window.mermaid.initialize({
      startOnLoad: true,
      theme: "base",
      themeVariables: {
        fontFamily: "Space Grotesk",
        primaryColor: "#ffffff",
        primaryTextColor: "#1b1b1f",
        lineColor: "#1b1b1f",
        tertiaryColor: "#f3f0ec"
      }
    });
  }
}

init();
