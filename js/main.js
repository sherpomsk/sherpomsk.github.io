(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav
    ?.querySelectorAll("a")
    .forEach((link) =>
      link.addEventListener("click", () => nav.classList.remove("open")),
    );

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.14 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        let value = 0;
        const step = Math.max(1, Math.ceil(target / 35));
        const tick = () => {
          value = Math.min(target, value + step);
          el.textContent = value;
          if (value < target) requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }),
    { threshold: 0.7 },
  );
  document
    .querySelectorAll("[data-count]")
    .forEach((el) => counterObserver.observe(el));

  // Замените ссылку на адрес созданной публичной Яндекс Формы.
  const yandexFormUrl =
    "https://forms.yandex.ru/u/6b224665de8ec3ecdc6d229f?iframe=1";
  const modal = document.querySelector("[data-modal]");
  const frame = document.querySelector("[data-yandex-frame]");
  const openButtons = document.querySelectorAll("[data-open-form]");
  const closeButtons = document.querySelectorAll("[data-close-form]");

  const closeModal = () => {
    modal?.classList.remove("is-open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (frame) frame.src = "";
  };
  const openModal = () => {
    if (!modal || !frame) return;
    frame.src = yandexFormUrl;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  openButtons.forEach((button) => button.addEventListener("click", openModal));
  closeButtons.forEach((button) =>
    button.addEventListener("click", closeModal),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
})();

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".service-card").forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");
  });
});
