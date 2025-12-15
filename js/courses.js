"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const filters = Array.from(
    document.querySelectorAll(".courses-toolbar__filter")
  );
  const searchInput = document.querySelector(".courses-toolbar__input");
  const cards = Array.from(document.querySelectorAll(".course-card"));

  if (!filters.length || !searchInput || !cards.length) {
    console.warn("Courses: missing required DOM elements.");
    return;
  }

  function getCardCategory(card) {
    const tag = card.querySelector(".course-card__tag");
    if (!tag) return null;

    const categoryClass = Array.from(tag.classList).find((cls) =>
      cls.startsWith("course-card__tag--")
    );

    if (!categoryClass) return null;

    return categoryClass.replace("course-card__tag--", "");
  }

  function getFilterCategory(filterEl) {
    const text = filterEl.childNodes[0].textContent.trim().toLowerCase();

    if (text === "all") return "all";
    if (text.startsWith("hr")) return "hr";

    return text;
  }

  function setActiveFilter(activeEl) {
    filters.forEach((f) => f.classList.remove("is-active"));
    activeEl.classList.add("is-active");
  }

  let activeCategory = "all";
  let searchQuery = "";

  function applyFilters() {
    cards.forEach((card) => {
      const cardCategory = getCardCategory(card);
      const title = card
        .querySelector(".course-card__title")
        .textContent.toLowerCase();

      const matchesCategory =
        activeCategory === "all" || cardCategory === activeCategory;

      const matchesSearch = title.includes(searchQuery);

      card.style.display = matchesCategory && matchesSearch ? "" : "none";
    });

    updateCounters();
  }

  function updateCounters() {
    const counts = {};

    cards.forEach((card) => {
      if (card.style.display === "none") return;

      const category = getCardCategory(card);
      if (!category) return;

      counts[category] = (counts[category] || 0) + 1;
    });

    filters.forEach((filter) => {
      const category = getFilterCategory(filter);
      const countEl = filter.querySelector(".count");
      if (!countEl) return;

      if (category === "all") {
        countEl.textContent = cards.filter(
          (card) => card.style.display !== "none"
        ).length;
      } else {
        countEl.textContent = counts[category] || 0;
      }
    });
  }

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeCategory = getFilterCategory(filter);
      setActiveFilter(filter);
      applyFilters();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    applyFilters();
  });

  applyFilters();
});
