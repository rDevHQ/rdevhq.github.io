const navItems = Array.from(document.querySelectorAll("[data-panel]"));
const panels = Array.from(document.querySelectorAll(".panel:not([hidden])"));
const panelLinks = Array.from(document.querySelectorAll("[data-link-panel]"));

function getPanelId(panel) {
  return panel.dataset.panelId;
}

function panelFromHash() {
  const id = location.hash.replace("#", "");
  return panels.some((panel) => getPanelId(panel) === id) ? id : "overview";
}

function showPanel(panelId, { push = false, scroll = true, updateUrl = true } = {}) {
  const normalizedPanelId = panelId === "sharing" ? "rrepodocs" : panelId;
  const targetPanel = panels.find((panel) => getPanelId(panel) === normalizedPanelId) ?? panels[0];
  const targetPanelId = getPanelId(targetPanel);

  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel === targetPanel);
  });

  navItems.forEach((item) => {
    const isActive = item.dataset.panel === targetPanelId;
    item.classList.toggle("is-active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  if (updateUrl) {
    const url = `#${targetPanelId}`;
    if (push) {
      history.pushState({ panel: targetPanelId }, "", url);
    } else if (location.hash !== url) {
      history.replaceState({ panel: targetPanelId }, "", url);
    }
  }

  if (scroll) {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showPanel(item.dataset.panel, { push: true }));
});

panelLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPanel(link.dataset.linkPanel, { push: true });
  });
});

window.addEventListener("popstate", () => {
  showPanel(panelFromHash(), { updateUrl: false });
});

window.addEventListener("hashchange", () => {
  showPanel(panelFromHash(), { updateUrl: false });
});

showPanel(panelFromHash(), { scroll: false, updateUrl: false });
