// Independent of the page markup, shared with the optional catalog checks.
function filterProjects(items, sections, section, query) {
  const normalize = value => value.normalize("NFKC").toLowerCase().trim();
  const words = normalize(query).split(/\s+/);
  return items.filter(item => {
    if (section !== "all" && item.section !== section) return false;
    const text = normalize([
      sections[item.section], item.subject, item.title, item.keywords, item.summary, item.type
    ].join(" "));
    return words.every(word => text.includes(word));
  });
}

function startCatalog() {
  const nav = document.querySelector("nav");
  const field = document.querySelector("#search");
  const gallery = document.querySelector("#gallery");
  const status = document.querySelector("#status");
  const template = document.querySelector("#project");
  const views = document.querySelectorAll("[data-view]");
  const labels = { all: "全部", ...sections };
  const buttons = new Map();
  let current = "all";

  function projectCard(item) {
    const card = template.content.firstElementChild.cloneNode(true);
    const cover = card.querySelector(".cover");
    card.href = item.href;
    cover.dataset.subject = item.subject;
    if (item.cover) {
      const image = new Image();
      image.alt = "";
      image.loading = "lazy";
      image.onerror = () => image.remove();
      image.src = item.cover;
      cover.prepend(image);
    }
    card.querySelector(".format").textContent = item.type;
    card.querySelector(".subject").textContent = labels[item.section] + "   /   " + item.subject;
    card.querySelector("h2").textContent = item.title;
    card.querySelector("p").textContent = item.summary;
    return card;
  }

  function emptyState() {
    const panel = document.createElement("div");
    panel.className = "empty";
    panel.textContent = field.value.trim() ? "当前分区没有匹配的作品。" : "这个分区暂时留白。";
    if (field.value.trim()) {
      const reset = document.createElement("button");
      reset.textContent = "清除搜索";
      reset.onclick = () => {
        field.value = "";
        update();
        field.focus();
      };
      panel.append(reset);
    }
    return panel;
  }

  function render() {
    const matches = filterProjects(projects, labels, current, field.value);
    for (const [key, button] of buttons) {
      button.setAttribute("aria-pressed", String(key === current));
    }
    status.textContent = labels[current] + "，共 " + matches.length + " 个作品";
    gallery.replaceChildren(...(matches.length ? matches.map(projectCard) : [emptyState()]));
  }

  // Keep filters when returning from a project, even without local storage.
  function update() {
    const params = new URLSearchParams({s: current});
    if (field.value) params.set("q", field.value);
    try { history.replaceState(null, "", "#" + params); } catch { /* file: URLs */ }
    render();
  }

  function restore() {
    const params = new URLSearchParams(location.hash.slice(1));
    current = buttons.has(params.get("s")) ? params.get("s") : "all";
    field.value = params.get("q") || "";
    render();
  }

  function setLayout(layout) {
    gallery.dataset.layout = layout === "list" ? "list" : "grid";
    for (const button of views) {
      button.setAttribute("aria-pressed", String(button.dataset.view === gallery.dataset.layout));
    }
  }

  for (const [key, name] of Object.entries(labels)) {
    const button = document.createElement("button");
    const count = document.createElement("span");
    button.textContent = name;
    count.textContent = String(filterProjects(projects, labels, key, "").length).padStart(2, "0");
    count.setAttribute("aria-hidden", "true");
    button.append(count);
    button.onclick = () => {
      current = key;
      field.value = "";
      update();
    };
    buttons.set(key, button);
    nav.append(button);
  }

  const storageKey = "stlloyd.layout";
  try { setLayout(localStorage.getItem(storageKey)); } catch { setLayout("grid"); }
  for (const button of views) {
    button.onclick = () => {
      setLayout(button.dataset.view);
      try { localStorage.setItem(storageKey, gallery.dataset.layout); } catch { /* private browsing */ }
    };
  }
  field.addEventListener("input", update);
  window.addEventListener("keydown", event => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "/" && document.activeElement !== field) {
      event.preventDefault();
      field.focus();
      field.select();
    } else if (event.key === "Escape" && document.activeElement === field) {
      field.value = "";
      update();
      field.blur();
    }
  });
  window.addEventListener("hashchange", restore);
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
  restore();
}

if (typeof document !== "undefined") startCatalog();

