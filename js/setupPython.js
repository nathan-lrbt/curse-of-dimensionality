window.pyodideReady = (async () => {
  let pyodide = await loadPyodide();
  await pyodide.loadPackage("micropip");
  const micropip = pyodide.pyimport("micropip");
  await micropip.install("scipy");
  return pyodide;
})();
