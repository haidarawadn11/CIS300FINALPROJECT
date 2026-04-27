const sedans = [
  "2026-cla.jpg",
  "2026-eqe.jpg",
  "2026-sclass.jpg"
];


const suvs = [
  "2026-cla.jpg",
  "2026-eqe.jpg",
  "2026-sclass.jpg"
];


const luxury = [
  "2026-cla.jpg",
  "2026-eqe.jpg",
  "2026-sclass.jpg"
];


let s = 0;
let u = 0;
let l = 0;


function rotate() {
  document.getElementById("sedan-img").src = sedans[s];
  document.getElementById("suv-img").src = suvs[u];
  document.getElementById("luxury-img").src = luxury[l];


  s = (s + 1) % sedans.length;
  u = (u + 1) % suvs.length;
  l = (l + 1) % luxury.length;
}


function goPage(page) {
  window.location.href = page;
}


setInterval(rotate, 3000);
rotate();
