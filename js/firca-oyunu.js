// ===== TOOTH BRUSHING GAME =====

let brushCanvas, brushCtx;
let brushSpots = [];
let brushTimer = 30;
let brushInterval = null;
let brushAnimFrame = null;
let isBrushing = false;
let brushPos = { x: -100, y: -100 };
let totalSpots = 0;

function startBrushingGame() {
  brushCanvas = document.getElementById('brushing-canvas');
  if (!brushCanvas) return;
  brushCtx = brushCanvas.getContext('2d');

  // Reset
  if (brushInterval) clearInterval(brushInterval);
  if (brushAnimFrame) cancelAnimationFrame(brushAnimFrame);

  brushTimer = 30;
  isBrushing = false;
  brushPos = { x: -100, y: -100 };

  // Resize canvas for device
  const maxW = Math.min(400, window.innerWidth - 60);
  const ratio = maxW / 400;
  brushCanvas.width = 400;
  brushCanvas.height = 450;
  brushCanvas.style.width = maxW + 'px';
  brushCanvas.style.height = (450 * ratio) + 'px';

  // Generate plaque spots on the tooth
  generateSpots(18);
  totalSpots = brushSpots.length;

  // Start timer
  updateBrushUI();
  brushInterval = setInterval(() => {
    brushTimer--;
    updateBrushUI();
    if (brushTimer <= 0) {
      clearInterval(brushInterval);
      endBrushingGame();
    }
  }, 1000);

  // Events
  brushCanvas.onmousedown = () => { isBrushing = true; };
  brushCanvas.onmouseup = () => { isBrushing = false; };
  brushCanvas.onmousemove = (e) => {
    const rect = brushCanvas.getBoundingClientRect();
    const scaleX = brushCanvas.width / rect.width;
    const scaleY = brushCanvas.height / rect.height;
    brushPos.x = (e.clientX - rect.left) * scaleX;
    brushPos.y = (e.clientY - rect.top) * scaleY;
    if (isBrushing) cleanSpots();
  };

  brushCanvas.ontouchstart = (e) => {
    e.preventDefault();
    isBrushing = true;
    updateTouchPos(e);
  };
  brushCanvas.ontouchmove = (e) => {
    e.preventDefault();
    updateTouchPos(e);
    if (isBrushing) cleanSpots();
  };
  brushCanvas.ontouchend = () => { isBrushing = false; };

  // Start render loop
  renderBrushGame();
}

function updateTouchPos(e) {
  const touch = e.touches[0];
  const rect = brushCanvas.getBoundingClientRect();
  const scaleX = brushCanvas.width / rect.width;
  const scaleY = brushCanvas.height / rect.height;
  brushPos.x = (touch.clientX - rect.left) * scaleX;
  brushPos.y = (touch.clientY - rect.top) * scaleY;
}

function generateSpots(count) {
  brushSpots = [];
  // Tooth shape bounds (roughly)
  for (let i = 0; i < count; i++) {
    let x, y, valid = false;
    let attempts = 0;
    while (!valid && attempts < 50) {
      x = 100 + Math.random() * 200;
      y = 60 + Math.random() * 280;
      // Check if inside tooth shape (rough ellipse + roots)
      const dx = (x - 200) / 100;
      const dy = (y - 180) / 160;
      if (dx * dx + dy * dy < 0.85) {
        valid = true;
      }
      attempts++;
    }
    if (valid) {
      brushSpots.push({
        x: x,
        y: y,
        radius: 12 + Math.random() * 10,
        cleaned: false,
        opacity: 0.7 + Math.random() * 0.3
      });
    }
  }
}

function cleanSpots() {
  const brushRadius = 25;
  brushSpots.forEach(spot => {
    if (spot.cleaned) return;
    const dx = brushPos.x - spot.x;
    const dy = brushPos.y - spot.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < brushRadius + spot.radius * 0.5) {
      spot.cleaned = true;
    }
  });

  const cleaned = brushSpots.filter(s => s.cleaned).length;
  if (cleaned === totalSpots && totalSpots > 0) {
    clearInterval(brushInterval);
    endBrushingGame();
  }
}

function renderBrushGame() {
  const ctx = brushCtx;
  ctx.clearRect(0, 0, 400, 450);

  // Background
  ctx.fillStyle = '#E3F2FD';
  ctx.fillRect(0, 0, 400, 450);

  // Draw tooth shape
  drawTooth(ctx);

  // Draw plaque spots
  brushSpots.forEach(spot => {
    if (spot.cleaned) return;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(139, 119, 42, ${spot.opacity})`;
    ctx.fill();
    ctx.strokeStyle = 'rgba(100, 80, 20, 0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Draw sparkles on cleaned areas
  brushSpots.forEach(spot => {
    if (!spot.cleaned) return;
    ctx.save();
    ctx.globalAlpha = 0.4 + Math.sin(Date.now() / 300 + spot.x) * 0.3;
    ctx.font = '16px serif';
    ctx.fillText('✨', spot.x - 8, spot.y + 5);
    ctx.restore();
  });

  // Draw brush cursor
  if (brushPos.x > 0 && brushPos.y > 0) {
    ctx.save();
    ctx.translate(brushPos.x, brushPos.y);
    ctx.rotate(-0.5);
    // Brush handle
    ctx.fillStyle = '#4FC3F7';
    ctx.roundRect(-4, -35, 8, 35, 3);
    ctx.fill();
    // Brush head
    ctx.fillStyle = '#81C784';
    ctx.roundRect(-10, -50, 20, 18, 4);
    ctx.fill();
    // Bristles
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    for (let i = -6; i <= 6; i += 3) {
      ctx.beginPath();
      ctx.moveTo(i, -50);
      ctx.lineTo(i, -56);
      ctx.stroke();
    }
    ctx.restore();
  }

  brushAnimFrame = requestAnimationFrame(renderBrushGame);
}

function drawTooth(ctx) {
  ctx.save();

  // Tooth body
  ctx.beginPath();
  ctx.moveTo(120, 250);
  ctx.quadraticCurveTo(80, 150, 110, 70);
  ctx.quadraticCurveTo(140, 30, 200, 25);
  ctx.quadraticCurveTo(260, 30, 290, 70);
  ctx.quadraticCurveTo(320, 150, 280, 250);

  // Left root
  ctx.quadraticCurveTo(260, 280, 230, 250);
  ctx.quadraticCurveTo(220, 350, 195, 380);
  ctx.quadraticCurveTo(180, 350, 170, 250);
  ctx.quadraticCurveTo(140, 280, 120, 250);

  ctx.closePath();

  // Fill white
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E0E0E0';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Shine
  ctx.beginPath();
  ctx.ellipse(155, 80, 15, 25, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();

  ctx.restore();
}

function updateBrushUI() {
  const cleaned = brushSpots.filter(s => s.cleaned).length;
  const percent = totalSpots > 0 ? Math.round((cleaned / totalSpots) * 100) : 0;
  const scoreEl = document.getElementById('brush-score');
  const timerEl = document.getElementById('brush-timer');
  if (scoreEl) scoreEl.textContent = 'Temizlik: %' + percent;
  if (timerEl) timerEl.textContent = '⏱️ ' + brushTimer + 's';
}

function endBrushingGame() {
  cancelAnimationFrame(brushAnimFrame);
  clearInterval(brushInterval);

  const cleaned = brushSpots.filter(s => s.cleaned).length;
  const percent = Math.round((cleaned / totalSpots) * 100);

  const ctx = brushCtx;

  // Draw result overlay
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(0, 0, 400, 450);

  ctx.fillStyle = '#FFFFFF';
  ctx.roundRect(50, 130, 300, 190, 20);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#5D4037';

  if (percent >= 80) {
    ctx.font = '40px serif';
    ctx.fillText('🎉', 200, 180);
    ctx.font = 'bold 22px Nunito, sans-serif';
    ctx.fillText('Harika!', 200, 220);
    ctx.font = '16px Nunito, sans-serif';
    ctx.fillText('Dişin pırıl pırıl!', 200, 250);
    ctx.fillText('Temizlik: %' + percent, 200, 280);
    if (typeof showConfetti === 'function') showConfetti();
  } else {
    ctx.font = '40px serif';
    ctx.fillText('💪', 200, 180);
    ctx.font = 'bold 22px Nunito, sans-serif';
    ctx.fillText('İyi deneme!', 200, 220);
    ctx.font = '16px Nunito, sans-serif';
    ctx.fillText('Tekrar deneyelim!', 200, 250);
    ctx.fillText('Temizlik: %' + percent, 200, 280);
  }

  ctx.font = '14px Nunito, sans-serif';
  ctx.fillStyle = '#8D6E63';
  ctx.fillText('Tekrar oynamak için "Yeniden Başla" tıkla', 200, 305);
}

// Add roundRect polyfill for older browsers
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
    this.beginPath();
    this.moveTo(x + r.tl, y);
    this.lineTo(x + w - r.tr, y);
    this.quadraticCurveTo(x + w, y, x + w, y + r.tr);
    this.lineTo(x + w, y + h - r.br);
    this.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
    this.lineTo(x + r.bl, y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - r.bl);
    this.lineTo(x, y + r.tl);
    this.quadraticCurveTo(x, y, x + r.tl, y);
    this.closePath();
  };
}
