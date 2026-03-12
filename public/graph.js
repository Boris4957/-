export function drawSalesGraph(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0,0,w,h);
  const values = [12, 18, 9, 22, 15, 27, 19, 24, 30, 21, 18, 26];
  const labels = ['Ян', 'Фев', 'Мар', 'Апр', 'Май', 'Юни', 'Юли', 'Авг', 'Сеп', 'Окт', 'Ное', 'Дек'];
  const max = Math.max(...values);
  const pad = 30;
  const gw = w - pad * 2;
  const gh = h - pad * 2;
  const barW = gw / values.length - 8;
  ctx.fillStyle = '#9aa3af';
  ctx.font = '12px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#1f2530';
  ctx.beginPath();
  ctx.moveTo(pad, h - pad);
  ctx.lineTo(w - pad, h - pad);
  ctx.stroke();
  values.forEach((v, i) => {
    const x = pad + i * (barW + 8);
    const y = h - pad - (v / max) * gh;
    ctx.fillStyle = i % 2 === 0 ? '#60a5fa' : '#34d399';
    ctx.fillRect(x, y, barW, (v / max) * gh);
    ctx.fillStyle = '#9aa3af';
    ctx.fillText(labels[i], x + barW / 2, h - pad + 16);
  });
}
