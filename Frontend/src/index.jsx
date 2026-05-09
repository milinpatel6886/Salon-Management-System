import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import App from './App.jsx';

/* ── Custom cursor ─────────────────────────────────────────── */
const dot  = document.createElement('div'); dot.id  = 'cursor-dot';
const ring = document.createElement('div'); ring.id = 'cursor-ring';
document.body.appendChild(dot);
document.body.appendChild(ring);

let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});
(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

/* ── Scroll reveal ─────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
const attachReveal = () =>
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
window.addEventListener('DOMContentLoaded', attachReveal);
setTimeout(attachReveal, 600);

/* ── Render ────────────────────────────────────────────────── */
ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
);
