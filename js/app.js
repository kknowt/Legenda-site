const masters = {
  hair: [
    {
      name: "Анна Миронова",
      role: "Топ-стилист · 9 лет опыта",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
      about: "Специализируется на сложных окрашиваниях, воздушных формах и образах, которые легко поддерживать дома."
    },
    {
      name: "Ева Соколова",
      role: "Стилист-колорист · 6 лет опыта",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
      about: "Работает с натуральными оттенками, мягкими растяжками цвета и подбирает стрижки с учётом структуры волос."
    },
    {
      name: "Максим Орлов",
      role: "Стилист · 7 лет опыта",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
      about: "Создаёт точные формы, современные короткие стрижки и лёгкие укладки для особенных событий."
    }
  ],
  nails: [
    {
      name: "Мария Белова",
      role: "Nail-мастер · 7 лет опыта",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
      about: "За безупречно чистый маникюр, тонкое покрытие и минималистичный дизайн любой сложности."
    },
    {
      name: "София Лебедева",
      role: "Мастер маникюра и педикюра · 5 лет опыта",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85",
      about: "Специалист по эстетическому педикюру, восстановлению ногтей и деликатному уходу."
    }
  ],
  massage: [
    {
      name: "Александр Ветров",
      role: "Массажист · 10 лет опыта",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
      about: "Сертифицированный специалист по классическому, расслабляющему и лимфодренажному массажу."
    }
  ]
};

const services = [
  { id: "haircut", title: "Стрижки", text: "Женские и мужские формы с учётом вашего стиля", group: "hair", description: "Наши стилисты создают точные и удобные формы, которые красиво отрастают и легко укладываются." },
  { id: "styling", title: "Укладки", text: "Лёгкие повседневные и вечерние образы", group: "hair", description: "От естественной текстуры до вечернего образа — подберём укладку к вашему настроению и событию." },
  { id: "color", title: "Окрашивание", text: "Бережный цвет и современные техники", group: "hair", description: "Работаем с бережными составами, сложными техниками и цветом, который подчёркивает тон кожи и глаз." },
  { id: "massage", title: "Массаж", text: "Восстановление, лёгкость и глубокое расслабление", group: "massage", description: "Персонально подбираем технику и интенсивность, чтобы снять напряжение и вернуть телу лёгкость." },
  { id: "manicure", title: "Маникюр", text: "Безупречная форма, уход и тонкое покрытие", group: "nails", description: "Деликатная обработка, укрепление и стойкое покрытие с вниманием к каждой детали." },
  { id: "pedicure", title: "Педикюр", text: "Эстетичный и бережный уход за стопами", group: "nails", description: "Комфортная процедура, эстетичная обработка и длительное ощущение ухоженности." }
];

const workCategories = [
  { id: "all", label: "Все работы" },
  { id: "haircut", label: "Стрижки" },
  { id: "styling", label: "Укладки" },
  { id: "color", label: "Окрашивание" },
  { id: "manicure", label: "Маникюр" },
  { id: "pedicure", label: "Педикюр" }
];

const works = [
  { category: "haircut", title: "Мягкая форма", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85" },
  { category: "color", title: "Тёплый блонд", image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=85" },
  { category: "manicure", title: "Нежный нюд", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85" },
  { category: "styling", title: "Воздушные волны", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85" },
  { category: "pedicure", title: "Чистая эстетика", image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85" },
  { category: "color", title: "Медные акценты", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85" },
  { category: "haircut", title: "Текстурный боб", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=85" },
  { category: "manicure", title: "Глубокий бордо", image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85" },
  { category: "styling", title: "Собранный образ", image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=85" },
  { category: "pedicure", title: "Уход и цвет", image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85" }
];

const servicesGrid = document.querySelector("#services-grid");
const filters = document.querySelector("#work-filters");
const worksGrid = document.querySelector("#works-grid");
const mastersView = document.querySelector("#masters-view");
const mastersTitle = document.querySelector("#masters-title");
const mastersDescription = document.querySelector("#masters-description");
const mastersGrid = document.querySelector("#masters-grid");
const menuToggle = document.querySelector(".menu-toggle");
const lightbox = document.querySelector("#lightbox");

function renderServices() {
  servicesGrid.innerHTML = services.map((service, index) => `
    <button class="service-card reveal" type="button" data-service="${service.id}">
      <span class="service-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="service-arrow" aria-hidden="true">↗</span>
      <h3>${service.title}</h3>
      <p>${service.text}</p>
    </button>
  `).join("");

  servicesGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-service]");
    if (card) openMasters(card.dataset.service);
  });
}

function renderFilters() {
  filters.innerHTML = workCategories.map((category) => `
    <button class="filter-button${category.id === "all" ? " active" : ""}" type="button" data-filter="${category.id}">
      ${category.label}
    </button>
  `).join("");

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelector(".active")?.classList.remove("active");
    button.classList.add("active");
    renderWorks(button.dataset.filter);
  });
}

function renderWorks(filter = "all") {
  const visibleWorks = filter === "all" ? works : works.filter((work) => work.category === filter);
  worksGrid.innerHTML = visibleWorks.map((work) => {
    const category = workCategories.find((item) => item.id === work.category);
    return `
      <figure class="work-card reveal" tabindex="0" data-image="${work.image}" data-title="${work.title}">
        <img src="${work.image}" alt="${work.title}" loading="lazy">
        <figcaption><span>${work.title}</span><span>${category.label}</span></figcaption>
      </figure>
    `;
  }).join("");
  observeReveals(worksGrid);
}

function openMasters(serviceId, updateHistory = true) {
  const service = services.find((item) => item.id === serviceId);
  if (!service) return;

  mastersTitle.textContent = `Мастера: ${service.title.toLowerCase()}`;
  mastersDescription.textContent = service.description;
  mastersGrid.innerHTML = masters[service.group].map((master) => `
    <article class="master-card">
      <figure><img src="${master.image}" alt="${master.name} — ${master.role}" loading="lazy"></figure>
      <div class="master-info">
        <h2>${master.name}</h2>
        <p class="master-role">${master.role}</p>
        <p>${master.about}</p>
      </div>
    </article>
  `).join("");

  document.body.classList.add("show-masters");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "instant" });
  document.title = `${service.title} — мастера Legenda`;
  if (updateHistory) history.pushState({ serviceId }, "", `#masters/${serviceId}`);
}

function closeMasters(updateHistory = true) {
  document.body.classList.remove("show-masters");
  document.title = "Legenda — салон красоты";
  if (updateHistory) history.pushState({}, "", "#services");
  requestAnimationFrame(() => document.querySelector("#services").scrollIntoView());
}

function openLightbox(card) {
  const image = lightbox.querySelector("img");
  image.src = card.dataset.image;
  image.alt = card.dataset.title;
  lightbox.classList.add("open");
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.classList.remove("lightbox-open");
}

function observeReveals(scope = document) {
  if (!("IntersectionObserver" in window)) {
    scope.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  scope.querySelectorAll(".reveal:not(.visible)").forEach((item) => observer.observe(item));
}

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector(".main-nav").addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (document.body.classList.contains("show-masters")) {
    document.body.classList.remove("show-masters");
    document.title = "Legenda — салон красоты";
  }
});

document.querySelector("#masters-back").addEventListener("click", () => closeMasters());

worksGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".work-card");
  if (card) openLightbox(card);
});

worksGrid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".work-card")) {
    event.preventDefault();
    openLightbox(event.target);
  }
});

lightbox.querySelector("button").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("#form-success").classList.add("visible");
});

window.addEventListener("popstate", () => {
  const match = location.hash.match(/^#masters\/(.+)$/);
  if (match) openMasters(match[1], false);
  else document.body.classList.remove("show-masters");
});

renderServices();
renderFilters();
renderWorks();
observeReveals();

const initialRoute = location.hash.match(/^#masters\/(.+)$/);
if (initialRoute) openMasters(initialRoute[1], false);
