window.addEventListener("DOMContentLoaded", () => {
  const toc = document.querySelector(".toc");

  // Surligne la section courante dans le sommaire
  window.addEventListener("scroll", (event) => {
    let anchors = document.querySelectorAll(".anchor.benefits");
    let links = document.querySelectorAll(".benefits.toc-item");
    let theme = document.documentElement.getAttribute("data-theme");

    if (theme == "dark") {
      anchors = document.querySelectorAll(".anchor.curse");
      links = document.querySelectorAll(".curse.toc-item");
    }

    if (
      typeof anchors != "undefined" &&
      anchors != null &&
      typeof links != "undefined" &&
      links != null
    ) {
      let scrollTop = window.scrollY;

      // Remet à zéro tous les liens
      links.forEach((link, index) => {
        link.classList.remove("active");
      });

      // Itère à l'envers sur les liens et surligne le 1er lien qui est plus haut qu'un offset
      for (let i = anchors.length - 1; i >= 0; i--) {
        if (scrollTop > anchors[i].offsetTop - 75) {
          links[i].classList.add("active");
          break;
        }
      }
    }
  });

  /* Effet de transition lors du switch de thème */
  const overlays = document.querySelectorAll(".overlay");
  const benefitsBtn = document.querySelector(".benefits-btn");
  const curseBtn = document.querySelector(".curse-btn");

  benefitsBtn.addEventListener("click", (event) => {
    for (let i = 0; i < overlays.length; i++) {
      overlays[i].classList.remove("active");
    }
    setTimeout(() => {
      document.documentElement.setAttribute("data-theme", "light");
      toc.classList.remove("curse");
      toc.classList.add("benefits");
      curseBtn.classList.remove("active");
      benefitsBtn.classList.add("active");
    }, 1000);
  });
  curseBtn.addEventListener("click", (event) => {
    for (let i = 0; i < overlays.length; i++) {
      overlays[i].classList.add("active");
    }
    setTimeout(() => {
      document.documentElement.setAttribute("data-theme", "dark");
      toc.classList.remove("benefits");
      toc.classList.add("curse");
      benefitsBtn.classList.remove("active");
      curseBtn.classList.add("active");
      window.curse1.resize();
      window.curse2.resize();
      window.curse3.resize();
      window.curse4.resize();
    }, 1000);
  });

  // Use enter to generate graphs
  const blessNumIn = document.getElementById("blessing-input-1");
  const blessGen = document.getElementById("blessing-btn-1");
  const cursenNumIn1 = document.getElementById("curse-nInput-1");
  const cursenNumIn2 = document.getElementById("curse-nInput-2");
  const cursedNumIn = document.getElementById("curse-dInput-1");
  const curseGen1 = document.getElementById("curse-btn-1");
  const curseGen2 = document.getElementById("curse-btn-2");

  blessNumIn.addEventListener("keyup", (event) => {
    if (event.key !== "Enter") return;
    blessGen.click();
    event.preventDefault();
  });

  cursenNumIn1.addEventListener("keyup", (event) => {
    if (event.key !== "Enter") return;
    curseGen1.click();
    event.preventDefault();
  });

  cursenNumIn2.addEventListener("keyup", (event) => {
    if (event.key !== "Enter") return;
    curseGen2.click();
    event.preventDefault();
  });

  cursedNumIn.addEventListener("change", (event) => {
    curseGen1.click();
    event.preventDefault();
  });

  /* Collapsable block for proof or code viewing */
  function collapsable(selector, openText, closeText) {
    const blocks = document.querySelectorAll(selector);

    blocks.forEach((block) => {
      const btn = document.querySelector(`#${block.id} > button`);
      btn.addEventListener("click", (event) => {
        if (block.classList.contains("active")) {
          block.classList.remove("active");
          btn.innerHTML = openText;
        } else {
          block.classList.add("active");
          btn.innerHTML = closeText;
        }
      });
    });
  }
  collapsable(".proof", "View the proof", "Hide the proof");
  collapsable(".pycode", "View the Python code", "Hide the Python code"); 

  /* Dynamic table of contents */
  const anchors = document.querySelectorAll(".anchor");

  anchors.forEach((anchor) => {
    const isCurse = anchor.classList.contains("curse");
    const theme = isCurse ? "curse" : "benefits";
    const link = document.querySelector(`#${anchor.id} .toc-link`);
    const h2title = document.querySelector(`#${anchor.id} h2`);
    const h3title = document.querySelector(`#${anchor.id} h3`);
    const ish2 = h2title != null
    let name = null;
    if (ish2) {
      name = h2title.innerHTML;
    } else {
      name = "\u23F5 " + h3title.innerHTML;
    }

    const href = link.getAttribute("href");
    const tocItem = document.createElement("a");
    tocItem.classList.add(theme);
    tocItem.setAttribute("href", href);
    const tocItemText = document.createElement("p");
    tocItem.appendChild(tocItemText);
    tocItem.classList.add("toc-item");
    tocItemText.innerHTML = name;
    if (!ish2) {
      tocItem.classList.add("subtitle")
    }
    toc.appendChild(tocItem);
  });
});
