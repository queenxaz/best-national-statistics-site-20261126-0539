// charts.js — small canvas chart helpers. No library: every chart is drawn
// with the 2D canvas API so the first load stays tiny.
export function drawLineChart(canvas, series, opts) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const pad = { l: 72, r: 12, t: 14, b: 26 };
  const vals = series.map((p) => p.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  const span = (max - min) || 1;
  min -= span * 0.12; max += span * 0.12;
  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / (series.length - 1);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b);
  ctx.strokeStyle = "#d7dee8"; ctx.lineWidth = 1;
  ctx.fillStyle = "#5b6b82"; ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  for (let g = 0; g <= 3; g++) {
    const v = min + ((max - min) * g) / 3, gy = y(v);
    ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(w - pad.r, gy); ctx.stroke();
    ctx.fillText(opts.format(v), pad.l - 6, gy + 4);
  }
  ctx.textAlign = "center";
  series.forEach((p, i) => { if (i % 2 === 0 || i === series.length - 1) ctx.fillText(String(p.year), x(i), h - 8); });
  ctx.beginPath();
  series.forEach((p, i) => { i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value)); });
  ctx.strokeStyle = opts.color || "#0b5fa5"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.lineTo(x(series.length - 1), h - pad.b); ctx.lineTo(x(0), h - pad.b); ctx.closePath();
  ctx.fillStyle = (opts.color || "#0b5fa5") + "22"; ctx.fill();
  series.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(p.value), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fff"; ctx.fill();
    ctx.strokeStyle = opts.color || "#0b5fa5"; ctx.lineWidth = 2; ctx.stroke();
  });
}

export function drawBarChart(canvas, rows, opts) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const pad = { l: 8, r: 52, t: 8, b: 8 };
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = (h - pad.t - pad.b) / rows.length;
  const barH = Math.min(20, rowH * 0.55);
  ctx.font = "12px system-ui, sans-serif";
  rows.forEach((r, i) => {
    const y = pad.t + i * rowH + (rowH - barH) / 2;
    const bw = ((w - pad.l - pad.r - 130) * r.value) / max;
    ctx.fillStyle = "#0b5fa5";
    ctx.fillRect(pad.l + 130, y, bw, barH);
    ctx.fillStyle = "#1c2b3a"; ctx.textAlign = "right";
    ctx.fillText(r.label, pad.l + 122, y + barH / 2 + 4);
    ctx.textAlign = "left"; ctx.fillStyle = "#33475e";
    ctx.fillText(opts.format(r.value), pad.l + 130 + bw + 6, y + barH / 2 + 4);
  });
}

export function drawDonut(canvas, rows, colors) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const size = Math.min(canvas.clientWidth, canvas.clientHeight);
  canvas.width = size * dpr; canvas.height = size * dpr;
  ctx.scale(dpr, dpr);
  const cx = size / 2, cy = size / 2, r = size / 2 - 8, inner = r * 0.58;
  const total = rows.reduce((s, x) => s + x.value, 0);
  let a = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep); ctx.closePath();
    ctx.fillStyle = colors[i % colors.length]; ctx.fill();
    a += sweep;
  });
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fff"; ctx.fill();
  ctx.fillStyle = "#1c2b3a"; ctx.font = "bold 20px system-ui, sans-serif";
  ctx.textAlign = "center"; ctx.fillText(rows.length + " groups", cx, cy - 2);
  ctx.font = "12px system-ui, sans-serif"; ctx.fillStyle = "#5b6b82";
  ctx.fillText("share of total", cx, cy + 16);
}
