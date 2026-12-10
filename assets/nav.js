/* About David sub-menu: a disclosure button (WAI-ARIA disclosure navigation pattern).
   Without JavaScript the sub-pages simply show as links in the menu. */
(function () {
  var items = document.querySelectorAll(".site-nav .has-sub");
  Array.prototype.forEach.call(items, function (li) {
    var btn = li.querySelector(".sub-toggle");
    var sub = li.querySelector(".sub");
    if (!btn || !sub) return;
    function set(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      sub.hidden = !open;
    }
    set(false);
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    li.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    li.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !li.contains(e.relatedTarget)) set(false);
    });
    document.addEventListener("click", function (e) { if (!li.contains(e.target)) set(false); });
  });
})();
