(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  // Sticky header style on scroll
  var header = $("#site-header");
  function onScroll() {
    var s = window.scrollY > 12;
    header.classList.toggle("border-b", s);
    header.classList.toggle("border-border", s);
    header.classList.toggle("bg-background/85", s);
    header.classList.toggle("backdrop-blur-xl", s);
    header.classList.toggle("bg-background", !s);
  }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  var menu = $("#mobile-menu"), openBtn = $("#menu-open"), closeBtn = $("#menu-close");
  function setMenu(open) {
    menu.hidden = !open;
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.focus(); else openBtn.focus();
  }
  openBtn.addEventListener("click", function () { setMenu(true); });
  closeBtn.addEventListener("click", function () { setMenu(false); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.hidden = true; document.body.style.overflow = ""; }); });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", function (m) { if (m.matches && !menu.hidden) setMenu(false); });

  // Projects: filter + lightbox
  var lb = $("#lightbox");
  if (lb) {
    var ACTIVE = ["bg-primary", "text-primary-foreground"], IDLE = ["border", "border-border", "bg-card", "text-muted-foreground"];
    $$(".cat-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-cat");
        $$(".cat-btn").forEach(function (x) {
          var on = x === b;
          ACTIVE.forEach(function (k) { x.classList.toggle(k, on); });
          IDLE.forEach(function (k) { x.classList.toggle(k, !on); });
        });
        $$(".proj").forEach(function (p) { p.hidden = !(c === "All" || p.getAttribute("data-cat") === c); });
      });
    });
    var img = $("#lb-img"), cap = $("#lb-cap"), last = null;
    function closeLb() { lb.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
    $$(".proj").forEach(function (p) {
      p.addEventListener("click", function () {
        last = p;
        img.src = p.getAttribute("data-img");
        img.alt = cap.textContent = p.getAttribute("data-cap");
        lb.hidden = false; document.body.style.overflow = "hidden"; $("#lb-close").focus();
      });
    });
    lb.addEventListener("click", closeLb);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  // Contact form -> WhatsApp / email
  var form = $("#quote-form");
  if (form) {
    var PHONE = "263785832022", EMAIL = "mbeweconstructionhre@gmail.com", err = $("#form-error");
    function build() {
      var f = new FormData(form);
      var name = String(f.get("name") || "").trim(), phone = String(f.get("phone") || "").trim(), details = String(f.get("details") || "").trim();
      if (!name || phone.replace(/\D/g, "").length < 9 || !details) { err.hidden = false; return null; }
      err.hidden = true;
      return { name: name, msg: "Quote request\nName: " + name + "\nPhone: " + phone + "\nLocation: " + (f.get("location") || "-") + "\nService: " + f.get("service") + "\n\n" + details };
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var m = build(); if (!m) return;
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m.msg), "_blank", "noopener");
    });
    $("#send-email").addEventListener("click", function () {
      var m = build(); if (!m) return;
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Quote request — " + m.name) + "&body=" + encodeURIComponent(m.msg);
    });
  }
})();
