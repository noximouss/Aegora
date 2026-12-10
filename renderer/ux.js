// Aegora interface motion and comfort helpers. Loaded after renderer.js, so it
// can use its globals (tabs, cur, closeTab, newTab, T, ent, syncOverlay).
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const EXIT_SELECTOR = ".dlg,#tabContext,#findbar";
  const nativeRemove = Element.prototype.remove;

  // Dialogs, context menus and the find bar are removed in many places with a
  // plain el.remove(). Play a short exit animation first. Ids are stripped right
  // away so code that immediately recreates the element finds only the new one.
  Element.prototype.remove = function remove() {
    if (!this.isConnected || reduceMotion.matches || this.classList.contains("leaving") || !this.matches?.(EXIT_SELECTOR)) return nativeRemove.call(this);
    const el = this;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      nativeRemove.call(el);
      if (typeof syncOverlay === "function") syncOverlay();
    };
    el.classList.add("leaving");
    el.removeAttribute("id");
    el.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    el.addEventListener("animationend", (event) => { if (event.target === el) finish(); });
    setTimeout(finish, 260);
    if (typeof syncOverlay === "function") syncOverlay();
  };

  const tabIndexOf = (node) => {
    const value = Number(node?.dataset?.i);
    return Number.isInteger(value) && value >= 0 ? value : -1;
  };

  // Middle click closes a tab, like in other browsers.
  document.addEventListener("mousedown", (event) => {
    if (event.button === 1 && event.target.closest?.(".tab")) event.preventDefault();
  });
  document.addEventListener("auxclick", (event) => {
    if (event.button !== 1) return;
    const node = event.target.closest?.(".tab");
    if (!node) return;
    event.preventDefault();
    const index = tabIndexOf(node);
    if (index >= 0) closeTab(index, 1);
  });

  // Double click on the empty part of the tab strip opens a new tab.
  // The strip itself ignores pointer events, so test the click position.
  document.addEventListener("dblclick", (event) => {
    if (event.target.closest?.(".tab,.tab-group-head,button,input,#view,#top,.pop,.dlg,#set")) return;
    const rect = document.querySelector("#tabs")?.getBoundingClientRect();
    if (rect && event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) newTab();
  });

  // A vertical mouse wheel scrolls the tab strip sideways when it overflows.
  document.addEventListener("wheel", (event) => {
    const strip = event.target.closest?.("#tabs");
    if (!strip || strip.scrollWidth <= strip.clientWidth || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    strip.scrollLeft += event.deltaY;
  }, { passive: false });

  // Keep the active tab in view after switching with the keyboard.
  const revealActiveTab = () => {
    const node = document.querySelector("#tabs .tab.on");
    node?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
  };
  new MutationObserver(() => requestAnimationFrame(revealActiveTab)).observe(document.querySelector("#tabs"), { childList: true });

  // Escape in the address bar restores the current address and returns focus.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.target.id !== "url") return;
    const tab = T(), entry = tab && !tab.page && tab.i >= 0 ? ent(tab) : null;
    event.target.value = entry ? entry.u : "";
    event.target.blur();
  });

  // Soft highlight that follows the pointer on primary buttons.
  document.addEventListener("pointermove", (event) => {
    const surface = event.target.closest?.(".pill:not(.soft):not(.danger):not(.update-later)");
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    surface.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    surface.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, { passive: true });
})();
