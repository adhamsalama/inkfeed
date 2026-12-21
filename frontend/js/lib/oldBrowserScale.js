// Old Kindle browsers lay the page out at the screen's full pixel width,
// which makes everything tiny. Newer browsers (with CSS.supports) do not need this.
(function () {
    if (window.CSS && window.CSS.supports) { return; }
    // The floating scroll buttons do not stay in place here, so hide them
    document.write("<style>#scroll-buttons { display: none; }</style>");
    var width = window.innerWidth || screen.width;
    if (width > 800) {
        document.documentElement.style.zoom = (width / 600).toFixed(2);
    }
})();
