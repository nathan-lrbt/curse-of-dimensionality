const body = document.querySelector("body");

const blessGraphContainer1 = document.getElementById(
  "blessing-graph-container-1",
);
const blessGraph1 = document.getElementById("blessing-graph-1");
const blessGraphBtn1 = document.getElementById("blessing-btn-1");
const blessInput1 = document.getElementById("blessing-input-1");
var distInput = document.querySelector('input[name="bless_distrib"]:checked');

const blessGraphContainer2 = document.getElementById(
  "blessing-graph-container-2",
);
const blessGraph2 = document.getElementById("blessing-graph-2");

let bless1 = null;
let bless2 = null;

let pyodide = await window.pyodideReady;

function runPythonScript(script, vars) {
  pyodide.registerJsModule("js_vars_bless", vars);
  const py_func = pyodide.runPython(script);
  return py_func;
}

body.classList.remove("loading");

const js_vars_bless = {
  N: Number(blessInput1.value),
  dist: distInput.value,
};

function processRes(res) {
  const resJs = res.toJs();
  const mean = Array.from(resJs[0]);
  const mu = resJs[1][0];
  const nsamples = Array.from(resJs[2]);
  const standard_deviation = Array.from(resJs[3]);
  return [mean, mu, nsamples, standard_deviation];
}

function generateBlessGraph1() {
  const data1 = {
    labels: null,
    datasets: [
      {
        label: "Sample mean",
        // data: mean,
        data: null,
        borderColor: "blue",
        borderWidth: 2,
        pointRadius: 0,
      },
      {
        label: "μ+σN",
        // data: nsamples.map((_,i)=>mu+standard_deviation[i]),
        data: null,
        borderColor: "orange",
        backgroundColor: "rgba(255,125,39,0.5)",
        borderWidth: 1,
        pointRadius: 0,
        fill: "+1",
      },
      {
        label: "μ-σN",
        // data: nsamples.map((_,i)=>mu-standard_deviation[i]),
        data: null,
        borderColor: "orange",
        borderWidth: 1,
        pointRadius: 0,
        fill: false,
      },
      {
        label: "Expected value",
        // data: nsamples.map(()=>mu),
        data: null,
        borderColor: "red",
        borderDash: [5, 5],
        borderWidth: 3,
        pointRadius: 0,
      },
    ],
  };

  const config1 = {
    type: "line",
    data: data1,
    options: {
      responsive: true,
      plugins: {
        filler: { propagate: true },
        legend: { position: "top" },
        title: { display: true, text: "Mean convergence" },
      },
      scales: {
        x: { title: { display: true, text: "N" } },
        y: { title: { display: true, text: "Mean" } },
      },
    },
  };

  bless1 = new Chart(blessGraph1, config1);
}

function generateBlessGraph2() {
  const data2 = {
    labels: null,
    datasets: [
      {
        label: "σN",
        data: null,
        borderDash: [5, 5],
        borderColor: "green",
        borderWidth: 3,
        pointRadius: 0,
      },
    ],
  };

  const config2 = {
    type: "line",
    data: data2,
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Evolution of σN as a function of N" },
      },
      scales: {
        x: { title: { display: true, text: "N" } },
        y: { title: { display: true, text: "σN" } },
      },
    },
  };

  bless2 = new Chart(blessGraph2, config2);
}

function updateBlessGraph1(mean, mu, nsamples, standard_deviation) {
  bless1.data.datasets[0].data = mean;
  bless1.data.datasets[1].data = nsamples.map(
    (_, i) => mu + standard_deviation[i],
  );
  bless1.data.datasets[2].data = nsamples.map(
    (_, i) => mu - standard_deviation[i],
  );
  bless1.data.datasets[3].data = nsamples.map(() => mu);
  bless1.data.labels = nsamples;
  bless1.update();
}

function updateBlessGraph2(nsamples, standard_deviation) {
  bless2.data.datasets[0].data = standard_deviation;
  bless2.data.labels = nsamples;
  bless2.update();
}

blessGraphBtn1.addEventListener("click", async (event) => {
  distInput = document.querySelector('input[name="bless_distrib"]:checked');
  js_vars_bless["dist"] = distInput.value;
  blessGraphContainer1.classList.add("loading");
  blessGraphContainer2.classList.add("loading");
  body.classList.add("freeze");
  var res;

  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);

  js_vars_bless["N"] = Number(blessInput1.value);
  res = runPythonScript(py_scripts.blessing.graph1, js_vars_bless);

  //===== Blessing Graphe 1 =====

  const [mean, mu, nsamples, standard_deviation] = processRes(res());
  updateBlessGraph1(mean, mu, nsamples, standard_deviation);

  //===== Blessing Graphe 2 =====

  updateBlessGraph2(nsamples, standard_deviation);

  blessGraphContainer1.classList.remove("loading");
  blessGraphContainer2.classList.remove("loading");
  body.classList.remove("freeze");

  res.destroy();
});

generateBlessGraph1();
generateBlessGraph2();
