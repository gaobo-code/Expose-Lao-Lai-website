const input = document.getElementById('keyboard-input');
const readings = document.getElementById('readings');
const result = document.getElementById('result');
const eventLog = document.getElementById('events');
const viewport = window.visualViewport;
document.getElementById('agent').textContent = navigator.userAgent;

function measure() {
  return {
    visual: viewport ? viewport.height : null,
    layout: document.documentElement.clientHeight
  };
}

function pixels(value) {
  return value === null ? '不可用' : `${Math.round(value)} px`;
}

let baseline;
let minimum;
let events;
let visualResizeCount;
let windowResizeCount;
let startedAt;
let poll;
let stopPoll;

function update(eventName) {
  const current = measure();
  minimum.layout = Math.min(minimum.layout, current.layout);
  if (current.visual !== null) {
    minimum.visual = Math.min(minimum.visual, current.visual);
  }

  if (eventName === 'visualViewport.resize') visualResizeCount += 1;
  if (eventName === 'window.resize') windowResizeCount += 1;
  if (eventName) {
    const elapsed = Math.round(performance.now() - startedAt);
    events.unshift(`+${elapsed} ms ${eventName} | 可视 ${pixels(current.visual)} | 布局 ${pixels(current.layout)}`);
    events.length = Math.min(events.length, 80);
    eventLog.textContent = events.join('\n');
  }

  const visualDrop = baseline.visual === null ? null : baseline.visual - minimum.visual;
  const layoutDrop = baseline.layout - minimum.layout;
  readings.textContent =
    `可视视口 ${pixels(current.visual)}（基线 ${pixels(baseline.visual)}）；` +
    `布局视口 ${pixels(current.layout)}（基线 ${pixels(baseline.layout)}）。`;
  result.textContent =
    `最大缩小量：可视 ${pixels(visualDrop)}，布局 ${pixels(layoutDrop)}。` +
    `resize 次数：visualViewport ${viewport ? visualResizeCount : '不可用'}，window ${windowResizeCount}。`;
}

function reset() {
  baseline = measure();
  minimum = { ...baseline };
  events = [];
  visualResizeCount = 0;
  windowResizeCount = 0;
  startedAt = performance.now();
  update('基线');
}

document.getElementById('reset').addEventListener('click', reset);
input.addEventListener('focus', () => {
  clearTimeout(stopPoll);
  clearInterval(poll);
  update('输入框聚焦');
  poll = setInterval(update, 150);
});
input.addEventListener('blur', () => {
  update('输入框失焦');
  stopPoll = setTimeout(() => clearInterval(poll), 1200);
});
window.addEventListener('resize', () => update('window.resize'));
if (viewport) {
  viewport.addEventListener('resize', () => update('visualViewport.resize'));
}
reset();
