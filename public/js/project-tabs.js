(function () {
  "use strict";

  var tabs = document.querySelectorAll(".project-brand-tab");
  if (!tabs.length) return;

  function activate(tab) {
    tabs.forEach(function (t) {
      var isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", isActive ? "true" : "false");
      t.setAttribute("tabindex", isActive ? "0" : "-1");

      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !isActive;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab);
    });
  });

  var tablist = document.querySelector(".project-brand-tablist");
  if (tablist) {
    tablist.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var list = Array.prototype.slice.call(tabs);
      var currentIndex = list.indexOf(document.activeElement);
      if (currentIndex === -1) return;
      var nextIndex = e.key === "ArrowRight"
        ? (currentIndex + 1) % list.length
        : (currentIndex - 1 + list.length) % list.length;
      list[nextIndex].focus();
      activate(list[nextIndex]);
    });
  }
})();
