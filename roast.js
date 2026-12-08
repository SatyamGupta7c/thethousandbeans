// Roast levels shared by the home page brew lab and the coffee page.
// 0 = lightest roast, 100 = darkest.
(function () {
  "use strict";
  var stops = ["#D9B48A", "#B98150", "#8A5530", "#5A3420", "#2B170D"];
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function colorAt(v) {
    var x = Math.max(0, Math.min(100, v)) / 100 * (stops.length - 1);
    var i = Math.min(stops.length - 2, Math.floor(x)), f = x - i;
    var a = hex(stops[i]), b = hex(stops[i + 1]);
    return "rgb(" + a.map(function (c, k) { return Math.round(c + (b[k] - c) * f); }).join(",") + ")";
  }
  // a value that moves smoothly across the roast range through the given points
  function curve(points) {
    return function (v) {
      var x = Math.max(0, Math.min(100, v)) / 100 * (points.length - 1);
      var i = Math.min(points.length - 2, Math.floor(x)), f = x - i;
      return points[i] + (points[i + 1] - points[i]) * f;
    };
  }
  window.TB_ROAST = {
    stops: stops,
    colorAt: colorAt,
    levels: [
      { vi: "Rang nhạt", en: "Light roast", bodyVi: "Nhẹ", bodyEn: "Light", notesVi: "Hoa, trái cây", notesEn: "Floral, fruity" },
      { vi: "Rang vừa nhạt", en: "Medium-light roast", bodyVi: "Nhẹ vừa", bodyEn: "Light-medium", notesVi: "Cam chanh, mật ong", notesEn: "Citrus, honey" },
      { vi: "Rang vừa", en: "Medium roast", bodyVi: "Vừa", bodyEn: "Medium", notesVi: "Caramel, hạt", notesEn: "Caramel, nutty" },
      { vi: "Rang vừa đậm", en: "Medium-dark roast", bodyVi: "Đậm", bodyEn: "Full", notesVi: "Sô-cô-la", notesEn: "Chocolate" },
      { vi: "Rang đậm", en: "Dark roast", bodyVi: "Rất đậm", bodyEn: "Heavy", notesVi: "Ca cao đắng, khói", notesEn: "Dark cocoa, smoky" }
    ],
    // taste profile (0-100) at each point of the slider
    taste: [
      { vi: "Độ chua", en: "Acidity", f: curve([92, 72, 50, 30, 14]) },
      { vi: "Độ ngọt", en: "Sweetness", f: curve([48, 62, 74, 62, 40]) },
      { vi: "Độ đậm", en: "Body", f: curve([24, 42, 60, 80, 95]) },
      { vi: "Độ đắng", en: "Bitterness", f: curve([10, 24, 42, 66, 90]) }
    ]
  };
})();
