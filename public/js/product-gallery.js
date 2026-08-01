(function () {
  "use strict";

  var thumbs = document.querySelectorAll(".pdetail-thumb");
  var mainSwatch = document.querySelector(".pdetail-main-image .pdetail-swatch");
  if (!thumbs.length || !mainSwatch) return;

  var variantClasses = ["pdetail-swatch--flat", "pdetail-swatch--installed", "pdetail-swatch--texture"];

  function activate(thumb) {
    thumbs.forEach(function (t) {
      t.classList.remove("active");
      t.setAttribute("aria-pressed", "false");
    });
    thumb.classList.add("active");
    thumb.setAttribute("aria-pressed", "true");

    var variant = thumb.getAttribute("data-variant");
    var label = thumb.getAttribute("data-label");

    mainSwatch.classList.remove.apply(mainSwatch.classList, variantClasses);
    if (variant) mainSwatch.classList.add("pdetail-swatch--" + variant);
    if (label) mainSwatch.setAttribute("aria-label", label);
  }

  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      activate(thumb);
    });
  });
})();
