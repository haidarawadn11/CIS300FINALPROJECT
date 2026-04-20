const cars = [
  { name: "CLA-Class", desc: "Compact and sporty sedan." },
  { name: "EQE Sedan", desc: "Electric and futuristic." },
  { name: "S-Class", desc: "Ultimate luxury sedan." }
];

function show(i) {
  document.getElementById("name").innerText = cars[i].name;
  document.getElementById("desc").innerText = cars[i].desc;
}