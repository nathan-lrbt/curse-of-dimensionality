const curseGraphContainer1 = document.getElementById("curse-graph-container-1");
const curseGraphContainer2 = document.getElementById("curse-graph-container-2");
const curseGraphContainer3 = document.getElementById("curse-graph-container-3");
const curseGraphContainer4 = document.getElementById("curse-graph-container-4");
const curseGraph1 = document.getElementById("curse-graph-1");
const curseGraph2 = document.getElementById("curse-graph-2");
const curseGraph3 = document.getElementById("curse-graph-3");
const curseGraph4 = document.getElementById("curse-graph-4");
const curseGraphBtn1 = document.getElementById("curse-btn-1");
const curseGraphBtn2 = document.getElementById("curse-btn-2");
const body = document.querySelector("body");
const n1Input = document.getElementById("curse-nInput-1");
const n2Input = document.getElementById("curse-nInput-2");
const dInput = document.getElementById("curse-dInput-1");

var normInput = document.querySelector('input[name="norm"]:checked');
var distInput = document.querySelector('input[name="distrib"]:checked');

let resJs = null;
let curse1 = null;
let curse2 = null;
let curse3 = null;
let curse4 = null;

let norm_used;

let pyodide = await window.pyodideReady;

const js_vars = {
  dimensions: [1, 2, 4, 8, 16, 32, 64, 128],
  N: 0,
  D: 0,
  N2: 0,
  norm: normInput.value,
  dist: distInput.value,
};
const dims = js_vars["dimensions"];
pyodide.registerJsModule("js_vars", js_vars);
let setup = pyodide.runPython(py_scripts.curse.setup);

function runPythonScript(script, vars) {
  pyodide.registerJsModule("js_vars", vars);
  const py_func = pyodide.runPython(script);
  return py_func;
}

let maxList = setup.toJs()[0];
let maxList2 = setup.toJs()[1];

body.classList.remove("loading");

const dvalue = document.querySelector("#dvalue");
dvalue.textContent = dInput.value;
dInput.addEventListener("input", (event) => {
  dvalue.textContent = event.target.value;
});

function processRes(res) {
  resJs = res.toJs();
  const maxList = resJs[0];
  const bars = resJs[1];
  const cvs = resJs[2];
  const barsNorm = resJs[3];
  return [maxList, bars, cvs, barsNorm];
}

function processConcentrationRes(res) {
  resJs = res.toJs();
  const points = resJs[0];
  const mu = resJs[1];
  return [points, mu];
}

const backgroundColors = [
  ["rgba(223, 118, 118, 0.6)"],
  ["rgba(242, 219, 150, 0.6)"],
  ["rgba(193, 240, 147, 0.6)"],
  ["rgba(138, 235, 162, 0.6)"],
  ["rgba(150, 242, 242, 0.6)"],
  ["rgba(141, 165, 237, 0.6)"],
  ["rgba(193, 147, 240, 0.6)"],
  ["rgba(238, 143, 214, 0.6)"],
];

function check_norm() {
  if (normInput.value == "l1") {
    norm_used = "L1";
  } else if (normInput.value == "l2") {
    norm_used = "L2";
  } else {
    norm_used = "L∞";
  }
}
check_norm();

function generateCircle(radius, centerX = 0, centerY = 0, density = 100) {
  const data = [];
  for (let i = 0; i <= density; i++) {
    const theta = (i / density) * 2 * Math.PI;
    data.push({
      x: centerX + radius * Math.cos(theta),
      y: centerY + radius * Math.sin(theta),
    });
  }
  return data;
}

function generateCurseGraph1() {
  const data1 = {
    datasets: [
      {
        type: "scatter",
        label: "Chosen center",
        data: [{ x: 0, y: 0 }],
        borderColor: "red",
        backgroundColor: "red",
        fill: true,
        order: 1,
      },
      {
        type: "scatter",
        label: "Samples",
        data: null,
        borderColor: "blue",
        backgroundColor: "blue",
        fill: true,
        order: 1,
      },
      {
        type: "scatter",
        label: "Experimental mean μ",
        data: null,
        showLine: true,
        pointRadius: 0,
        borderColor: "red",
        fill: false,
        tension: 0,
        order: 0,
      },
    ],
  };

  const config1 = {
    type: "scatter",
    data: data1,
    options: {
      plugins: {
        legend: {
          position: "bottom",
          align: "center",
          labels: {
            boxWidth: 10,
          },
        },
      },
      aspectRatio: 1,
      responsive: true,
      scales: {
        x: {
          type: "linear",
          title: {
            display: true,
            text: norm_used + " distance | " + distInput.value + " distribution",
          },
        },
        y: {
          type: "linear",
        },
      },
    },
  };

  curse1 = new Chart(curseGraph1, config1);
}

function generateCurseGraph2(maxList) {
  const labels = maxList.map((x) => x.toFixed(1));
  const bars = new Array(dims.length).fill(0);
  const datasets = bars.map((bar, idx) => {
    return {
      label: "D = " + js_vars["dimensions"][idx],
      data: bar,
      backgroundColor: backgroundColors[idx % backgroundColors.length],
      borderColor: ["rgb(12, 6, 7)"],
      borderWidth: 0,
      categoryPercentage: 1.0,
      barPercentage: 1.0,
      barThickness: "flex",
    };
  });

  const data2 = {
    labels: labels,
    datasets: datasets,
  };
  const config2 = {
    type: "bar",
    data: data2,
    options: {
      plugins: {
        legend: {
          position: "bottom",
          align: "center",
          labels: {
            boxWidth: 10,
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Euclidian density",
          },
        },
        x: {
          stacked: true,
          title: {
            display: true,
            text: norm_used + " distance | " + distInput.value + " distribution",
          },
        },
      },
    },
  };
  curse2 = new Chart(curseGraph2, config2);
}

function generateCurseGraph3(maxListNorm) {
  const labels = maxListNorm.map((x) => x.toFixed(1));

  const bars = new Array(dims.length).fill(0);
  const datasets = bars.map((bar, idx) => {
    return {
      label: "D = " + js_vars["dimensions"][idx],
      data: bar,
      backgroundColor: backgroundColors[idx % backgroundColors.length],
      borderColor: ["rgb(12, 6, 7)"],
      borderWidth: 0,
      categoryPercentage: 1.0,
      barPercentage: 1.0,
      barThickness: "flex",
    };
  });

  const data3 = {
    labels: labels,
    datasets: datasets,
  };
  const config3 = {
    type: "bar",
    data: data3,
    options: {
      plugins: {
        legend: {
          position: "bottom",
          align: "center",
          labels: {
            boxWidth: 10,
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Euclidian density",
          },
        },
        x: {
          stacked: true,
          title: {
            display: true,
            text: norm_used + " distance | " + distInput.value + " distribution",
          },
        },
      },
    },
  };
  curse3 = new Chart(curseGraph3, config3);
}

function generateCurseGraph4() {
  const data4 = {
    labels: null,
    datasets: [
      {
        label: "σ/μ",
        data: null,
        borderColor: "red",
        borderWidth: 3,
        pointRadius: 0,
        tension: 0,
      },
    ],
  };

  const config4 = {
    type: "line",
    data: data4,
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
        labels: {
          boxWidth: 10,
        },
        title: {
          display: false,
        },
      },
      scales: {
        x: {
          type: "linear",
          title: {
            display: true,
            text: "Dimensions",
          },
        },
        y: {
          title: {
            display: true,
            text: "σ/μ",
          },
        },
      },
    },
  };

  curse4 = new Chart(curseGraph4, config4);
}

function updateCurseGraph1(points, mu) {
  const circle = generateCircle(mu, 0, 0, 200);

  curse1.data.datasets[1].data = points;
  curse1.data.datasets[2].data = circle;
  curse1.options.scales.x.title.text = norm_used + " distance | " + distInput.value + " distribution";
  curse1.update();
}

function updateCurseGraph2(bars, maxList) {
  // Find the last bin index that has any data across all dimensions
  let lastIdx = 0;
  bars.forEach((bar) => {
    for (let i = bar.length - 1; i >= 0; i--) {
      if (bar[i] > 0) {
        lastIdx = Math.max(lastIdx, i);
        break;
      }
    }
  });

  const trimmedLabels = Array.from(maxList)
    .slice(0, lastIdx + 1)
    .map((x) => Number(x).toFixed(1));

  curse2.data.labels = trimmedLabels;
  curse2.data.datasets.forEach((dataset, idx) => {
    dataset.data = bars[idx];
  });
  curse2.options.scales.x.title.text = norm_used + " distance | " + distInput.value + " distribution";
  curse2.update();
}

function updateCurseGraph3(bars) {
  curse3.data.datasets.forEach((dataset, idx) => {
    dataset.data = bars[idx];
  });
  curse3.options.scales.x.title.text = norm_used + " distance | " + distInput.value + " distribution";
  curse3.update();
}

function updateCurseGraph4(cvs) {
  curse4.data.datasets[0].data = cvs;
  curse4.data.labels = dims;
  curse4.update();
}

curseGraphBtn1.addEventListener("click", async (event) => {
  normInput = document.querySelector('input[name="norm"]:checked');
  distInput = document.querySelector('input[name="distrib"]:checked');
  check_norm();
  js_vars["N"] = Math.round(Number(n1Input.value));
  js_vars["D"] = Math.round(Number(dInput.value));
  js_vars["norm"] = normInput.value;
  js_vars["dist"] = distInput.value;
  curseGraphContainer1.classList.add("loading");

  /* Empeche le user de scroll pendant la génération du graphe */
  body.classList.add("freeze");

  /*   Utiliser cette ligne 2 fois permet de forcer la mise à jour du DOM
  avant de run le code Python
  => permet d'afficher le loading spinner */
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);

  const res1 = runPythonScript(py_scripts.curse.graph2, js_vars);
  const [points, mu] = processConcentrationRes(res1);
  updateCurseGraph1(points, mu);
  curseGraphContainer1.classList.remove("loading");
  res1.destroy();

  body.classList.remove("freeze");
});

curseGraphBtn2.addEventListener("click", async (event) => {
  normInput = document.querySelector('input[name="norm"]:checked');
  distInput = document.querySelector('input[name="distrib"]:checked');
  check_norm();
  js_vars["N2"] = Math.round(Number(n2Input.value));
  js_vars["norm"] = normInput.value;
  js_vars["dist"] = distInput.value;
  curseGraphContainer2.classList.add("loading");
  curseGraphContainer3.classList.add("loading");
  curseGraphContainer4.classList.add("loading");

  /* Empeche le user de scroll pendant la génération du graphe */
  body.classList.add("freeze");

  /*   Utiliser cette ligne 2 fois permet de forcer la mise à jour du DOM
  avant de run le code Python
  => permet d'afficher le loading spinner */
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);

  const res2 = runPythonScript(py_scripts.curse.graph1, js_vars);
  const [maxList, bars, cvs, barsNorm] = processRes(res2);

  updateCurseGraph2(bars, maxList);
  updateCurseGraph3(barsNorm);
  updateCurseGraph4(cvs);
  curseGraphContainer2.classList.remove("loading");
  curseGraphContainer3.classList.remove("loading");
  curseGraphContainer4.classList.remove("loading");
  res2.destroy();

  body.classList.remove("freeze");
});

generateCurseGraph1();
generateCurseGraph2(maxList);
generateCurseGraph3(maxList2);
generateCurseGraph4();

window.curse1 = curse1;
window.curse2 = curse2;
window.curse3 = curse3;
window.curse4 = curse4;
