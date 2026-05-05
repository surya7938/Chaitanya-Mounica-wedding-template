/* ===== CANVAS ROPE ANIMATION (All Devices) ===== */

const welcomeOverlay = document.getElementById('welcomeOverlay');
const knotBtn = document.getElementById('knotBtn');
const canvas = document.getElementById('threadCanvas');
const ctx = canvas.getContext('2d');

let cw = canvas.width = window.innerWidth;
let ch = canvas.height = window.innerHeight;

const numNodes = 25;
let leftNodes = [];
let rightNodes = [];
let segLength = (cw / 2) / numNodes;
let isTied = true;
let physicsActive = true;
let startY = 0;
let droop = 40;

function updateThreadMetrics() {
  const isMobileThread = window.matchMedia('(max-width: 900px)').matches;
  startY = ch * (isMobileThread ? 0.65 : 0.6);
}

function initRopes() {
  leftNodes = [];
  rightNodes = [];
  for (let i = 0; i <= numNodes; i++) {
    let curveY = startY + (i / numNodes) * droop;
    leftNodes.push({ x: (cw / 2 / numNodes) * i, y: curveY, oldX: (cw / 2 / numNodes) * i, oldY: curveY, pinned: i === 0 || i === numNodes });
  }
  for (let i = 0; i <= numNodes; i++) {
    let curveY = startY + (1 - (i / numNodes)) * droop;
    rightNodes.push({ x: (cw / 2) + (cw / 2 / numNodes) * i, y: curveY, oldX: (cw / 2) + (cw / 2 / numNodes) * i, oldY: curveY, pinned: i === 0 || i === numNodes });
  }
}
updateThreadMetrics();
initRopes();

function simulate(nodes) {
  for (let i = 0; i < nodes.length; i++) {
    let p = nodes[i];
    if (!p.pinned) {
      let vx = (p.x - p.oldX) * 0.99;
      let vy = (p.y - p.oldY) * 0.99;
      p.oldX = p.x;
      p.oldY = p.y;
      p.x += vx;
      p.y += vy + 0.8;
    }
  }
  for (let iter = 0; iter < 5; iter++) {
    for (let i = 0; i < nodes.length - 1; i++) {
      let p1 = nodes[i];
      let p2 = nodes[i + 1];
      let dx = p2.x - p1.x;
      let dy = p2.y - p1.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      let diff = segLength - dist;
      let percent = diff / dist / 2;
      let ox = dx * percent;
      let oy = dy * percent;

      if (!p1.pinned) { p1.x -= ox; p1.y -= oy; }
      if (!p2.pinned) { p2.x += ox; p2.y += oy; }
    }
  }
}

function drawRope(nodes) {
  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  for (let i = 1; i < nodes.length; i++) ctx.lineTo(nodes[i].x, nodes[i].y);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#B91D34'; // Rich Crimson
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  for (let i = 1; i < nodes.length; i++) ctx.lineTo(nodes[i].x, nodes[i].y);
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = '#C9A227'; // Shimmering Gold
  ctx.stroke();
  ctx.setLineDash([]);
}

function animateCanvasRope() {
  if (!physicsActive) return;
  ctx.clearRect(0, 0, cw, ch);

  if (!isTied) {
    simulate(leftNodes);
    simulate(rightNodes);
  } else {
    leftNodes.forEach((n, i) => { if (!n.pinned) { n.x += Math.sin(Date.now() / 400 + i * 0.1) * 0.15; n.y += Math.cos(Date.now() / 300 + i * 0.1) * 0.1; } });
    rightNodes.forEach((n, i) => { if (!n.pinned) { n.x += Math.sin(Date.now() / 400 + i * 0.1) * 0.15; n.y += Math.cos(Date.now() / 300 + i * 0.1) * 0.1; } });
  }

  drawRope(leftNodes);
  drawRope(rightNodes);
  updateKnotPosition();

  requestAnimationFrame(animateCanvasRope);
}
animateCanvasRope();

function updateKnotPosition() {
  if (isTied && leftNodes.length > 0 && rightNodes.length > 0) {
    const meetingNode = leftNodes[leftNodes.length - 1];
    const knotX = meetingNode.x;
    let knotY = meetingNode.y;

    const isMobileThread = window.matchMedia('(max-width: 900px)').matches;
    if (isMobileThread) {
      knotY -= -5;
    } else {
      knotY += 7;
    }

    knotBtn.style.left = knotX + 'px';
    knotBtn.style.top = knotY + 'px';
  }
}

window.addEventListener('resize', () => {
  if (isTied) {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
    segLength = (cw / 2) / numNodes;
    updateThreadMetrics();
    initRopes();
    updateKnotPosition();
  }
});

updateKnotPosition();

knotBtn.addEventListener('click', () => {
  isTied = false;
  knotBtn.classList.add('cut');

  leftNodes[leftNodes.length - 1].pinned = false;
  rightNodes[0].pinned = false;

  leftNodes[leftNodes.length - 1].oldX += 30;
  leftNodes[leftNodes.length - 1].oldY -= 15;
  rightNodes[0].oldX -= 30;
  rightNodes[0].oldY -= 15;

  if (typeof playMusic === 'function') playMusic();
  document.body.style.overflow = '';

  setTimeout(() => {
    welcomeOverlay.classList.add('hidden');
  }, 700);

  setTimeout(() => { physicsActive = false; }, 3000);
});
