/* LearnGrid Offline Canvas Charts Fallback */
document.addEventListener("DOMContentLoaded", function () {
  function drawSpark(id, values, strokeColor) {
    var canvas = document.getElementById(id);
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    var max = Math.max.apply(null, values);
    var min = Math.min.apply(null, values);
    var span = max - min || 1;

    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    values.forEach(function (val, idx) {
      var x = (idx / (values.length - 1)) * (w - 6) + 3;
      var y = h - 4 - ((val - min) / span) * (h - 10);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  drawSpark("spark1", [12, 18, 15, 22, 19, 25], "#2563eb");
  drawSpark("spark2", [10, 14, 20, 24, 28, 34], "#0d9488");
  drawSpark("spark3", [2, 3, 3, 5, 6, 7], "#0284c7");
  drawSpark("spark4", [45, 58, 62, 74, 81, 89], "#d97706");

  var enrollCanvas = document.getElementById("enrollmentChart");
  if (!enrollCanvas || !enrollCanvas.getContext) return;

  var parent = enrollCanvas.parentElement;
  enrollCanvas.width = parent ? parent.clientWidth : 800;
  enrollCanvas.height = parent ? parent.clientHeight : 300;

  var ctx = enrollCanvas.getContext("2d");
  var labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var bars = [52, 58, 64, 70, 76, 82, 74, 68, 72, 75, 71, 69];
  var line = [68, 74, 82, 96, 92, 108, 98, 90, 95, 102, 94, 92];
  var maxVal = 120;

  var padLeft = 42;
  var padRight = 20;
  var padTop = 20;
  var padBottom = 36;
  var plotW = enrollCanvas.width - padLeft - padRight;
  var plotH = enrollCanvas.height - padTop - padBottom;
  var stepX = plotW / labels.length;

  ctx.clearRect(0, 0, enrollCanvas.width, enrollCanvas.height);

  // Horizontal grid lines & Y labels
  ctx.font = "12px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#6b7280";
  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;

  for (var g = 0; g <= 6; g++) {
    var val = g * 20;
    var y = padTop + plotH - (val / maxVal) * plotH;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(padLeft + plotW, y);
    ctx.stroke();
    ctx.fillText(String(val), 8, y + 4);
  }

  // Bars (Completion)
  ctx.fillStyle = "#0d9488";
  var barW = Math.max(10, stepX * 0.36);
  bars.forEach(function (v, i) {
    var h = (v / maxVal) * plotH;
    var x = padLeft + i * stepX + (stepX - barW) / 2;
    var y = padTop + plotH - h;
    ctx.fillRect(x, y, barW, h);

    ctx.fillStyle = "#6b7280";
    ctx.fillText(labels[i], padLeft + i * stepX + stepX * 0.25, enrollCanvas.height - 12);
    ctx.fillStyle = "#0d9488";
  });

  // Line (Enrollment)
  ctx.beginPath();
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 2.5;
  var points = [];

  line.forEach(function (v, i) {
    var x = padLeft + i * stepX + stepX / 2;
    var y = padTop + plotH - (v / maxVal) * plotH;
    points.push({ x: x, y: y });
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = "#2563eb";
  points.forEach(function (pt) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
});