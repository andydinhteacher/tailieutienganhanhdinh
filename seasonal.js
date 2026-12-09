/* Giao diện mùa lễ hội (Giáng sinh – Năm mới), nhẹ nhàng.
 * Tự BẬT từ 01/12 đến hết 02/01 (theo giờ máy người xem), ngoài khoảng đó tự TẮT – không cần sửa code.
 * Xem thử bất kỳ lúc nào: thêm ?xmas=1 vào link; tắt hẳn để so sánh: ?xmas=0.
 * Người xem có thể tắt tuyết (nút ❄) và đóng dải chúc mừng; lựa chọn được nhớ trên máy họ.
 * Muốn đổi thời gian: sửa START / END bên dưới (tháng tính từ 1).
 */
(function () {
  var START = { m: 12, d: 1 }, END = { m: 1, d: 2 };
  var q = new URLSearchParams(location.search).get("xmas");
  var now = new Date(), m = now.getMonth() + 1, d = now.getDate();
  var inSeason = (m === START.m && d >= START.d) || (m === END.m && d <= END.d) || (m > START.m) || (m < END.m);
  if (q === "0" || (q !== "1" && !inSeason)) return;

  var season = (m === 1 ? now.getFullYear() - 1 : now.getFullYear()); // mùa 2026 kéo sang 01/2027
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var isNewYear = m === 1 || (m === 12 && d >= 26);
  // Trang nào không muốn tuyết rơi: <script src="seasonal.js" data-snow="off">
  var me = document.currentScript, noSnow = !!(me && me.getAttribute("data-snow") === "off");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = document.createElement("style");
  css.textContent =
    ".xm-strip{position:relative;z-index:31;display:flex;align-items:center;justify-content:center;gap:10px;padding:7px 44px;" +
    "background:linear-gradient(90deg,#8e1b1b,#b42323 50%,#8e1b1b);color:#fff8e7;font:600 13px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center}" +
    ".xm-strip b{color:#ffd54a;font-weight:700}" +
    ".xm-strip button{position:absolute;top:50%;transform:translateY(-50%);border:0;background:rgba(255,255,255,.14);color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:14px;line-height:28px;padding:0}" +
    ".xm-strip .xm-x{right:8px}.xm-strip .xm-snow{left:8px}" +
    ".xm-strip button:hover{background:rgba(255,255,255,.26)}" +
    ".xm-garland{height:5px;background:repeating-linear-gradient(90deg,#c62828 0 14px,#f6efe2 14px 18px,#2e7d32 18px 32px,#f6efe2 32px 36px,#e0b33a 36px 44px,#f6efe2 44px 48px);opacity:.85}" +
    "#xm-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:25}" +
    ".xm-deco{display:inline-block;margin-left:6px;font-size:.95em;letter-spacing:2px;vertical-align:middle;user-select:none}" +
    ".xm-deco i{display:inline-block;font-style:normal;animation:xmBob 3.2s ease-in-out infinite}" +
    ".xm-deco i:nth-child(2){animation-delay:.5s}.xm-deco i:nth-child(3){animation-delay:1s}" +
    ".xm-side{position:fixed;z-index:24;pointer-events:none;font-size:26px;line-height:1.5;display:flex;flex-direction:column;gap:22px;opacity:.9;top:28%}" +
    ".xm-side span{display:block;animation:xmBob 4s ease-in-out infinite}.xm-side span:nth-child(even){animation-delay:1.3s}" +
    ".xm-side.l{left:10px}.xm-side.r{right:10px}" +
    "@media (max-width:1320px){.xm-side{display:none}}" +
    ".xm-hero{position:absolute;top:12px;right:14px;font-size:22px;letter-spacing:4px;pointer-events:none}" +
    "@keyframes xmBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}" +
    "@media (prefers-reduced-motion:reduce){.xm-deco i,.xm-side span{animation:none}}" +
    "@media (max-width:480px){.xm-strip{font-size:12px;padding:6px 40px}}" +
    "@media print{.xm-strip,.xm-garland,#xm-canvas{display:none!important}}";
  document.head.appendChild(css);

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    // Dải chúc mừng trên cùng (đóng được, nhớ theo mùa)
    var STRIP_KEY = "xm_strip_closed_" + season, SNOW_KEY = "xm_snow_off_" + season;
    var header = document.querySelector("header");
    if (store.get(STRIP_KEY) !== "1") {
      var strip = document.createElement("div");
      strip.className = "xm-strip";
      strip.setAttribute("role", "note");
      strip.innerHTML = "<span>" + (isNewYear
        ? "🎆 Chúc thầy cô và các em <b>Năm mới an khang</b>, dạy vui – học giỏi! ✨"
        : "🎄 Mùa lễ hội ấm áp – Chúc thầy cô và các em <b>Giáng sinh an lành</b>! ✨") + "</span>" +
        (noSnow ? "" : '<button type="button" class="xm-snow" aria-label="Bật/tắt tuyết rơi" title="Bật/tắt tuyết rơi">❄</button>') +
        '<button type="button" class="xm-x" aria-label="Đóng lời chúc" title="Đóng">✕</button>';
      document.body.insertBefore(strip, document.body.firstChild);
      strip.querySelector(".xm-x").addEventListener("click", function () { strip.remove(); store.set(STRIP_KEY, "1"); });
      if (!noSnow) strip.querySelector(".xm-snow").addEventListener("click", function () {
        var off = store.get(SNOW_KEY) === "1";
        store.set(SNOW_KEY, off ? "0" : "1");
        if (off) startSnow(); else stopSnow();
      });
    }
    // Dây kim tuyến mảnh dưới thanh tiêu đề
    // Icon nhỏ cạnh tiêu đề trang
    var h1 = document.querySelector("header h1") || document.querySelector(".hero h1");
    if (h1) {
      var dc = document.createElement("span"); dc.className = "xm-deco"; dc.setAttribute("aria-hidden", "true");
      dc.innerHTML = "<i>🎄</i><i>🎁</i><i>🍭</i>"; h1.appendChild(dc);
    }
    var hero = document.querySelector(".hero");
    if (hero && getComputedStyle(hero).position !== "static") {
      var hd = document.createElement("span"); hd.className = "xm-hero"; hd.setAttribute("aria-hidden", "true"); hd.textContent = "⭐🔔"; hero.appendChild(hd);
    }
    // Hai bên lề trang (chỉ màn hình rộng, không che nội dung)
    [["l", ["🎄", "🍭", "🎁", "⛄"]], ["r", ["🎁", "⭐", "🧦", "🎄"]]].forEach(function (s) {
      var el = document.createElement("div"); el.className = "xm-side " + s[0]; el.setAttribute("aria-hidden", "true");
      el.innerHTML = s[1].map(function (x) { return "<span>" + x + "</span>"; }).join(""); document.body.appendChild(el);
    });
    if (header) { var g = document.createElement("div"); g.className = "xm-garland"; g.setAttribute("aria-hidden", "true"); header.appendChild(g); }

    // Tuyết rơi nhẹ: ít bông, chậm, không chặn bấm, tắt khi người xem chọn giảm chuyển động
    var cv = null, raf = 0, flakes = [];
    function color() {
      var t = document.documentElement.getAttribute("data-theme") || "";
      return /dark/.test(t) ? "255,255,255" : "96,128,170";
    }
    var ICONS = ["🎁", "🍭", "⭐", "🎄", "🔔", "❄️"];
    function startSnow() {
      if (cv) return;
      cv = document.createElement("canvas"); cv.id = "xm-canvas"; cv.setAttribute("aria-hidden", "true");
      document.body.appendChild(cv);
      var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size(); addEventListener("resize", size);
      var n = W < 600 ? 26 : 45, ni = W < 600 ? 5 : 9;
      flakes = [];
      for (var i = 0; i < n + ni; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1.8 + Math.random() * 2.6, s: .35 + Math.random() * .6, w: Math.random() * 6.28, a: .5 + Math.random() * .4,
        ic: i >= n ? ICONS[i % ICONS.length] : null, z: 14 + Math.random() * 8, rot: Math.random() * 6.28 });
      function draw() {
        ctx.clearRect(0, 0, W, H);
        var c = color();
        for (var j = 0; j < flakes.length; j++) {
          var f = flakes[j];
          if (f.ic) {
            ctx.save(); ctx.globalAlpha = .9; ctx.translate(f.x, f.y); ctx.rotate(Math.sin(f.rot) * .35);
            ctx.font = f.z + "px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif"; ctx.textAlign = "center"; ctx.fillText(f.ic, 0, 0); ctx.restore();
          } else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = "rgba(" + c + "," + f.a + ")"; ctx.fill(); }
        }
      }
      if (reduce) { draw(); return; } // người xem chọn giảm chuyển động: tuyết đứng yên
      var last = 0;
      (function tick(t) {
        raf = requestAnimationFrame(tick);
        if (document.hidden || t - last < 33) return; // ~30 khung hình/giây cho nhẹ máy
        last = t;
        for (var j = 0; j < flakes.length; j++) {
          var f = flakes[j], k = f.ic ? .6 : 1;
          f.y += f.s * k; f.w += .012; f.rot += .02; f.x += Math.sin(f.w) * .35;
          if (f.y > H + 24) { f.y = -24; f.x = Math.random() * W; }
        }
        draw();
      })(0);
    }
    function stopSnow() { if (raf) cancelAnimationFrame(raf); raf = 0; if (cv) { cv.remove(); cv = null; } }
    if (!noSnow && store.get(SNOW_KEY) !== "1") startSnow();
  });
})();
