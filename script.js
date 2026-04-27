const pages = {
  home: [
    {
      name: "Sedans",
      desc: "Luxury sedans designed for comfort, performance, and innovation.",
      link: "sedans.html"
    },
    {
      name: "SUVs",
      desc: "Powerful and spacious SUVs built for versatility and all-road capability.",
      link: "suv.html"
    },
    {
      name: "Luxury",
      desc: "Ultra-premium vehicles offering the highest level of comfort and design.",
      link: "luxury.html"
    }
  ],

  sedans: [
    {
      name: "CLA-Class",
      desc: "Compact luxury sedan with sporty styling and efficient performance.",
      link: "cla.html"
    },
    {
      name: "EQE Sedan",
      desc: "Fully electric sedan with futuristic tech and smooth driving experience.",
      link: "eqe.html"
    },
    {
      name: "S-Class",
      desc: "Flagship luxury sedan with unmatched comfort and innovation.",
      link: "sclass.html"
    }
  ],

  suv: [
    {
      name: "GLC",
      desc: "Compact SUV balancing comfort, efficiency, and practicality.",
      link: "glc.html"
    },
    {
      name: "GLE",
      desc: "Mid-size SUV with strong performance and luxury interior.",
      link: "gle.html"
    },
    {
      name: "GLS",
      desc: "Full-size SUV with three-row seating and premium comfort.",
      link: "gls.html"
    }
  ],

  luxury: [
    {
      name: "Maybach S-Class",
      desc: "Ultra-luxury sedan with handcrafted interior and VIP comfort.",
      link: "maybach.html"
    },
    {
      name: "S-Class",
      desc: "Flagship Mercedes sedan with cutting-edge technology.",
      link: "sclass.html"
    },
    {
      name: "EQS",
      desc: "Electric flagship sedan with futuristic design and range.",
      link: "eqs.html"
    }
  ]
};

let page = document.body.dataset.page || "home";
let index = 0;

function show(i) {
  const item = pages[page][i];

  document.getElementById("name").innerText = item.name;
  document.getElementById("desc").innerText = item.desc;

  const btn = document.getElementById("moreBtn");

  if (btn) {
    btn.style.display = "inline-block";
    btn.onclick = () => window.location.href = item.link;
  }
}

function selectCategory(i) {
  show(i);
}

function next() {
  const track = document.getElementById("track");
  if (index < pages[page].length - 3) index++;
  track.style.transform = `translateX(-${index * 33.33}%)`;
}

function prev() {
  const track = document.getElementById("track");
  if (index > 0) index--;
  track.style.transform = `translateX(-${index * 33.33}%)`;
}