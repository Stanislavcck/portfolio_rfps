document.addEventListener("DOMContentLoaded", () => {
  // ===== 1) Самодрукуюче привітання зі святом =====
  const greetingEl = document.getElementById("greeting");

  const holidayText =
    "Бажаю гарного дня!🙂 Ласкаво прошу до мого портфоліо.";

  typewriter(greetingEl, holidayText, 35);

  // Рік у футері
  document.getElementById("year").textContent = new Date().getFullYear();

  // ===== 2) Пошук + показ лише відповідних елементів =====
  const input = document.getElementById("searchInput");
  const items = Array.from(document.querySelectorAll(".search-item"));
  const countEl = document.getElementById("searchCount");
  const noteEl = document.getElementById("searchNote");

  // показати все на старті
  updateSearch("");

  input.addEventListener("input", () => {
    updateSearch(input.value);
  });

  function updateSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    let shown = 0;

    items.forEach((el) => {

      const text = el.textContent.toLowerCase();
      const match = query === "" || text.includes(query);

      el.classList.toggle("is-hidden", !match);
      if (match) shown++;
    });

    countEl.textContent = String(shown);

    if (query === "") {
      noteEl.textContent = "(показано все)";
    } else if (shown === 0) {
      noteEl.textContent = "— нічого не знайдено";
    } else {
      noteEl.textContent = `— фільтр: "${query}"`;
    }
  }

  // ===== 3) Hover для полів форми через JS: фон + рамка =====
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const fields = form.querySelectorAll("input, textarea");

  fields.forEach((field) => {
    // наведення миші
    field.addEventListener("mouseenter", () => setFieldHover(field, true));
    field.addEventListener("mouseleave", () => setFieldHover(field, false));

    // ще й фокус (зручно, якщо вводиш з клавіатури)
    field.addEventListener("focus", () => setFieldHover(field, true));
    field.addEventListener("blur", () => setFieldHover(field, false));
  });

  function setFieldHover(el, isOn) {
    if (isOn) {
      // змінюємо саме через JS (вимога)
      el.style.backgroundColor = "rgba(255,255,255,0.07)";
      el.style.borderColor = "rgba(124,58,237,0.65)";
      el.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.18)";
    } else {
      // повертаємо CSS-стилі
      el.style.backgroundColor = "";
      el.style.borderColor = "";
      el.style.boxShadow = "";
    }
  }

  //  — щоб форма “працювала” без бекенду
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.textContent = "Дякую! Форма заповнена коректно";
    form.reset();
  });
});

/* ===== Typewriter helper ===== */
function typewriter(el, text, speedMs = 40) {
  el.textContent = "";
  let i = 0;

  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;

    if (i >= text.length) {
      clearInterval(timer);
    }
  }, speedMs);
}
