const specimens = [
  { title: "Monstera leaf", category: "leaf", img: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80" },
  { title: "Fern frond", category: "leaf", img: "https://images.unsplash.com/photo-1524594227084-1c9dd2c8b2b3?w=600&q=80" },
  { title: "Peace lily", category: "leaf", img: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80" },
  { title: "Peony bloom", category: "bloom", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80" },
  { title: "Wild poppy", category: "bloom", img: "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=600&q=80" },
  { title: "Dahlia", category: "bloom", img: "https://images.unsplash.com/photo-1500572476120-e3e94c8e73fc?w=600&q=80" },
  { title: "Amanita cap", category: "fungi", img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80" },
  { title: "Shelf fungus", category: "fungi", img: "https://images.unsplash.com/photo-1611845888117-dda57c9581a4?w=600&q=80" },
  { title: "Echeveria", category: "succulent", img: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=600&q=80" },
  { title: "Barrel cactus", category: "succulent", img: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&q=80" },
  { title: "Jade plant", category: "succulent", img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80" },
  { title: "Fiddlehead", category: "leaf", img: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=600&q=80" },
];

const gallery = document.getElementById("gallery");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderGallery() {
  gallery.innerHTML = "";
  specimens.forEach((s, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.category = s.category;
    card.dataset.index = i;
    card.style.animationDelay = `${i * 0.04}s`;
    card.innerHTML = `
      <div class="thumb-wrap">
        <span class="tag">${s.category}</span>
        <img src="${s.img}" alt="${s.title}" loading="lazy">
      </div>
      <div class="meta">
        <h3>${s.title}</h3>
        <p>Specimen ${String(i + 1).padStart(2, "0")}</p>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".card").forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbTitle = document.getElementById("lbTitle");
const lbIndex = document.getElementById("lbIndex");
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const s = specimens[currentIndex];
  lbImage.src = s.img;
  lbImage.alt = s.title;
  lbTitle.textContent = s.title;
  lbIndex.textContent = `${currentIndex + 1} / ${specimens.length}`;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showNext() {
  currentIndex = (currentIndex + 1) % specimens.length;
  updateLightbox();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + specimens.length) % specimens.length;
  updateLightbox();
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbNext").addEventListener("click", showNext);
document.getElementById("lbPrev").addEventListener("click", showPrev);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});

renderGallery();
