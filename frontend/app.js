// Detectar primera vez que se abre la app
if (!localStorage.getItem("sesa_first_run")) {
  // Marcar que ya se abrió una vez
  localStorage.setItem("sesa_first_run", "true");

  // Asegurar que NO haya usuario guardado
  localStorage.removeItem("sesa_user");
}


/* =============================
   MOSTRAR SECCIONES
============================= */

function mostrarSeccion(id) {
  // Ocultar todas las secciones
  document.querySelectorAll(".seccion").forEach((s) => {
    s.classList.remove("active");
    s.classList.add("d-none");
  });

  // Ocultar pantalla principal
  document.getElementById("homeGrid").classList.add("d-none");

  // Mostrar la sección seleccionada
  const sec = document.getElementById(id);
  sec.classList.remove("d-none");
  setTimeout(() => sec.classList.add("active"), 50);
}

function volverMenu() {
  // Ocultar todas las secciones
  document.querySelectorAll(".seccion").forEach((s) => {
    s.classList.remove("active");
    s.classList.add("d-none");
  });

  // Mostrar pantalla principal
  document.getElementById("homeGrid").classList.remove("d-none");
}

/* =============================
   NUEVA PANTALLA PRINCIPAL
============================= */

// Tus secciones (las mismas que usaba la sidebar)
const secciones = [
  {
    id: "topHabladores",
    label: "Yappers",
    icon: "bi-chat-dots-fill",
    clase: "grad-habladores",
  },
  {
    id: "topEmojis",
    label: "Emojis",
    icon: "bi-emoji-smile-fill",
    clase: "grad-emojis",
  },
  {
    id: "topSeseros",
    label: "Seseros",
    icon: "bi-people-fill",
    clase: "grad-seseros",
  },
  {
    id: "rankingLugares",
    label: "Lugares",
    icon: "bi-geo-alt-fill",
    clase: "grad-lugares",
  },

  // Nuevas secciones
  {
    id: "topMultimedia",
    label: "Multimedia",
    icon: "bi-camera-fill",
    clase: "grad-multimedia",
  },
  {
    id: "mensajesMes",
    label: "Mensajes por mes",
    icon: "bi-calendar-month",
    clase: "grad-mes",
  },
  {
    id: "mensajesSemana",
    label: "Días activos",
    icon: "bi-calendar-week",
    clase: "grad-semana",
  },
  {
    id: "mensajesHora",
    label: "Horas activas",
    icon: "bi-clock-fill",
    clase: "grad-hora",
  },
  {
    id: "usuariosMadrugada",
    label: "Nocturnos",
    icon: "bi-moon-stars-fill",
    clase: "grad-noche",
  },
  {
    id: "topPolloKfc",
    label: "Pollo y KFC",
    icon: "bi-emoji-smile-fill", // puedes cambiar el icono
    clase: "grad-emojis", // o crear un gradiente nuevo
  },
  {
    id: "topAgradecidos",
    label: "Más agradecidos",
    icon: "bi-hand-thumbs-up-fill",
    clase: "grad-agradecidos",
  },
  {
  id: "topPoleadores",
  label: "Poleadores",
  icon: "bi-flag-fill",
  clase: "grad-habladores"
}

  
];

/* =============================
   GENERAR GRID PRINCIPAL
============================= */

function initHomeGrid() {
  const pagesContainer = document.getElementById("homeGridPages");
  const dotsContainer = document.getElementById("homeGridDots");

  const itemsPerPage = 8; // 2x2
  const totalPages = Math.ceil(secciones.length / itemsPerPage);

  pagesContainer.innerHTML = "";
  dotsContainer.innerHTML = "";

  // Crear páginas
  for (let p = 0; p < totalPages; p++) {
    const page = document.createElement("div");
    page.className = "home-grid-page";
    page.dataset.page = p;

    const slice = secciones.slice(p * itemsPerPage, (p + 1) * itemsPerPage);

    slice.forEach((sec) => {
      const btn = document.createElement("div");
      btn.className = "home-btn";
      btn.onclick = () => mostrarSeccion(sec.id);

      btn.innerHTML = `
        <div class="home-btn-circle ${sec.clase}">
          <i class="bi ${sec.icon}"></i>
        </div>
        <div class="home-btn-label">${sec.label}</div>
      `;

      page.appendChild(btn);
    });

    pagesContainer.appendChild(page);
  }

  // Crear puntos
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.dataset.page = i;
    dot.onclick = () => goToHomePage(i);
    dotsContainer.appendChild(dot);
  }

  goToHomePage(0);
}

/* =============================
   CAMBIO DE PÁGINA
============================= */

let currentHomePage = 0;

function goToHomePage(page) {
  currentHomePage = page;
  const pages = document.querySelectorAll(".home-grid-page");

  pages.forEach((pg, i) => {
    pg.style.transform = `translateX(${(i - page) * 100}%)`;
  });

  document.querySelectorAll(".home-grid-dots .dot").forEach((d, i) => {
    d.classList.toggle("active", i === page);
  });
}

/* =============================
   SWIPE ENTRE PÁGINAS
============================= */

let startX = 0;

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;

  if (Math.abs(diff) > 50) {
    if (
      diff < 0 &&
      currentHomePage < document.querySelectorAll(".home-grid-page").length - 1
    ) {
      goToHomePage(currentHomePage + 1);
    } else if (diff > 0 && currentHomePage > 0) {
      goToHomePage(currentHomePage - 1);
    }
  }
});

/* -----------------------------
   SPLASH
------------------------------ */
window.addEventListener("load", () => {
  setTimeout(() => {
    const splash = document.getElementById("splash");
    splash.classList.add("fade-out");

    setTimeout(() => {
      splash.classList.add("d-none");
      document.getElementById("main-content").classList.remove("d-none");

      // Inicializar la pantalla principal AQUÍ
      initHomeGrid();
    }, 800);
  }, 1500);
});

/* -----------------------------
   CARGA DE DATOS + GRÁFICOS
------------------------------ */
fetch("data.json")
  .then((r) => r.json())
  .then((data) => {
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          offset: true,
          ticks: {
            color: "#fff",
            autoSkip: false,
            maxRotation: 45,
            font: { size: 12 },
          },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
      },
    };

    /* -----------------------------
       GRÁFICOS EXISTENTES
    ------------------------------ */

    // Habladores
    new Chart(document.getElementById("chartHabladores"), {
      type: "bar",
      data: {
        labels: data.top_habladores.map((x) => x.usuario),
        datasets: [
          {
            data: data.top_habladores.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Emojis (solo top 10)
    new Chart(document.getElementById("chartEmojis"), {
      type: "bar",
      data: {
        labels: data.emojis_totales.slice(0, 10).map((x) => x.emoji),
        datasets: [
          {
            data: data.emojis_totales.slice(0, 10).map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Seseros
    new Chart(document.getElementById("chartSeseros"), {
      type: "bar",
      data: {
        labels: data.top_seseros.map((x) => x.usuario),
        datasets: [
          {
            data: data.top_seseros.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Lugares
    new Chart(document.getElementById("chartLugares"), {
      type: "bar",
      data: {
        labels: data.ranking_lugares.map((x) => x.lugar),
        datasets: [
          {
            data: data.ranking_lugares.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    /* -----------------------------
       NUEVOS GRÁFICOS
    ------------------------------ */

    // Multimedia
    new Chart(document.getElementById("chartMultimedia"), {
      type: "bar",
      data: {
        labels: data.top_multimedia.map((x) => x.usuario),
        datasets: [
          {
            data: data.top_multimedia.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Mensajes por mes
    new Chart(document.getElementById("chartMensajesMes"), {
      type: "bar",
      data: {
        labels: data.mensajes_por_mes.map((x) => x.mes),
        datasets: [
          {
            data: data.mensajes_por_mes.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Mensajes por día de la semana
    new Chart(document.getElementById("chartMensajesSemana"), {
      type: "bar",
      data: {
        labels: data.mensajes_por_dia_semana.map((x) => x.dia_semana),
        datasets: [
          {
            data: data.mensajes_por_dia_semana.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Mensajes por hora
    new Chart(document.getElementById("chartMensajesHora"), {
      type: "bar",
      data: {
        labels: data.mensajes_por_hora.map((x) => `${x.hora}:00`),
        datasets: [
          {
            data: data.mensajes_por_hora.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Usuarios madrugada
    new Chart(document.getElementById("chartMadrugada"), {
      type: "bar",
      data: {
        labels: data.usuarios_madrugada.map((x) => x.usuario),
        datasets: [
          {
            data: data.usuarios_madrugada.map((x) => x.count),
            backgroundColor: "#4FDA68",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // POLLO / KFC
    new Chart(document.getElementById("chartPolloKfc"), {
      type: "bar",
      data: {
        labels: data.top_pollo_kfc.map((x) => x.usuario),
        datasets: [
          {
            data: data.top_pollo_kfc.map((x) => x.count),
            backgroundColor: "#FFB347",
            borderRadius: 6,
          },
        ],
      },
      options: baseOptions,
    });

    // Más agradecidos
new Chart(document.getElementById("chartAgradecidos"), {
  type: "bar",
  data: {
    labels: data.top_agradecidos.map((x) => x.usuario),
    datasets: [
      {
        data: data.top_agradecidos.map((x) => x.count),
        backgroundColor: "#4fda68",
        borderRadius: 6,
      },
    ],
  },
  options: baseOptions,
});

// Más poleadores
new Chart(document.getElementById("chartPoleadores"), {
  type: "bar",
  data: {
    labels: data.top_poleadores.map((x) => x.usuario),
    datasets: [
      {
        data: data.top_poleadores.map((x) => x.count),
        backgroundColor: "#FFD54F",
        borderRadius: 6,
      },
    ],
  },
  options: baseOptions,
});

renderTop3(
  document.querySelector("#topPoleadores .top3-container"),
  data.top_poleadores,
  (x) => `${x.count} días`
);

renderTop3(
  document.querySelector("#topAgradecidos .top3-container"),
  data.top_agradecidos,
  (x) => `${x.count} veces`
);


    renderTop3(
      document.querySelector("#topPolloKfc .top3-container"),
      data.top_pollo_kfc,
      (x) => `${x.count} menciones`
    );

    // PODIOS (TOP 3) — dejamos que renderTop3 saque el top por count
    renderTop3(
      document.querySelector("#topHabladores .top3-container"),
      data.top_habladores,
      (x) => `${x.count} mensajes`
    );

    renderTop3(
      document.querySelector("#topEmojis .top3-container"),
      data.emojis_totales,
      (x) => `${x.count} usos`
    );

    renderTop3(
      document.querySelector("#topSeseros .top3-container"),
      data.top_seseros,
      (x) => `${x.count} SESAS`
    );

    renderTop3(
      document.querySelector("#rankingLugares .top3-container"),
      data.ranking_lugares,
      (x) => `${x.count} veces`
    );

    // NUEVOS PODIOS
    renderTop3(
      document.querySelector("#topMultimedia .top3-container"),
      data.top_multimedia,
      (x) => `${x.count} envíos`
    );
    renderTop3(
      document.querySelector("#mensajesMes .top3-container"),
      data.mensajes_por_mes,
      (x) => `${x.count} mensajes`
    );
    renderTop3(
      document.querySelector("#mensajesSemana .top3-container"),
      data.mensajes_por_dia_semana,
      (x) => `${x.count} mensajes`
    );
    renderTop3(
      document.querySelector("#mensajesHora .top3-container"),
      data.mensajes_por_hora,
      (x) => `${x.count} mensajes`
    );
    renderTop3(
      document.querySelector("#usuariosMadrugada .top3-container"),
      data.usuarios_madrugada,
      (x) => `${x.count} mensajes`
    );
    // después de cargar data y de generar gráficos/podios:
    initWrappedFeature(data);
  });

/* -----------------------------
   FUNCIÓN PODIO
------------------------------ */
function renderTop3(container, data, labelFormatter) {
  container.innerHTML = "";

  // 1) Ordenar por count descendente
  const sorted = [...data].sort((a, b) => b.count - a.count);
  const top3 = sorted.slice(0, 3);

  // 2) Orden visual: 2º – 1º – 3º
  const podiumOrder = [1, 0, 2];

  podiumOrder.forEach((index) => {
    const item = top3[index];
    if (!item) return;

    const realPosition = index; // 0 = primero, 1 = segundo, 2 = tercero
    const displayPosition = realPosition + 1;

    // Determinar el texto principal
    const label =
      item.usuario ??
      item.emoji ??
      item.lugar ??
      item.mes ??
      item.dia_semana ??
      (item.hora !== undefined ? `${item.hora}:00` : "—");

    // Colores según posición
    const gradientClass =
      realPosition === 0
        ? "podium-first"
        : realPosition === 1
        ? "podium-second"
        : "podium-third";

    // Crear tarjeta
    const card = document.createElement("div");
    card.className = `podium-card ${gradientClass} animate__animated animate__fadeInUp`;

    card.innerHTML = `
      <div class="pos">#${displayPosition}</div>
      <div class="value">${escapeHtml(String(label))}</div>
      <div class="unit">${labelFormatter(item)}</div>
    `;

    container.appendChild(card);
  });
}

/* ---------- Wrapped: selección y resumen personalizado ---------- */

/**
 * Lógica:
 * - Mostrar prompt si no hay usuario guardado en localStorage
 * - Rellenar lista de nombres desde data.usuarios_completos (o top_habladores)
 * - Al seleccionar nombre: guardar en localStorage, generar resumen y mostrar sección wrappedSummary
 * - Botón compartir: html2canvas del #wrappedCard y descarga
 */

function initWrappedFeature(data) {
  // 1) preparar prompt con nombres
  const selectContainer = document.getElementById("wrapped-select-container");
  selectContainer.innerHTML = "";

  // Preferimos usuarios_completos si existe, si no top_habladores
  const usersArray =
    data.usuarios_completos && data.usuarios_completos.length
      ? data.usuarios_completos
      : data.top_habladores;

  // Crear botones por usuario
  usersArray.forEach((u) => {
    const btn = document.createElement("button");
    btn.textContent = u.usuario;
    btn.addEventListener("click", () => {
      localStorage.setItem("sesa_user", u.usuario);
      startWrappedSequence(u.usuario, data);
      hideWrappedPrompt();
    });
    selectContainer.appendChild(btn);
  });

  // Skip button: cerrar prompt y permitir navegar por la app
 document.getElementById("wrapped-skip").addEventListener("click", () => {
  localStorage.removeItem("sesa_user");
  hideWrappedPrompt();

  // ✅ Mostrar el menú principal
  document.getElementById("homeGrid")?.classList.remove("d-none");
  document.getElementById("mainMenu")?.classList.remove("d-none");
  document.getElementById("mainTitle")?.classList.remove("d-none");

  // ✅ Permitir scroll
  document.body.style.overflow = "";
});

  // Si ya hay usuario guardado, mostrar directamente su Wrapped
  const saved = localStorage.getItem("sesa_user");
  if (saved) {
    // Si el usuario existe en data, mostrar; si no, limpiar y mostrar prompt
    const exists = usersArray.some((x) => x.usuario === saved);
    if (exists) {
      startWrappedSequence(saved, data);
    } else {
      localStorage.removeItem("sesa_user");
      showWrappedPrompt();
    }
  } else {
    // Mostrar prompt al abrir la app (puedes cambiar la condición si quieres mostrar solo la primera vez)
    showWrappedPrompt();
  }
}

function showWrappedPrompt() {
  const prompt = document.getElementById("wrappedPrompt");
  prompt.classList.remove("d-none");
  // opcional: bloquear scroll del body
  document.body.style.overflow = "hidden";
}

function hideWrappedPrompt() {
  const prompt = document.getElementById("wrappedPrompt");
  prompt.classList.add("d-none");
  document.body.style.overflow = "";
}

/* ---------- Secuencia Wrapped por pantallas (uno a uno) - versión actualizada ---------- */

function startWrappedSequence(username, data) {
  // Ocultar menú principal y título
document.getElementById("mainMenu")?.classList.add("d-none");
document.getElementById("mainTitle")?.classList.add("d-none");

// Ocultar contenedor del menú completo
document.getElementById("homeGrid")?.classList.add("d-none");

  // ocultar otras secciones y prompt
  document.querySelectorAll(".seccion").forEach((s) => {
    s.classList.add("d-none");
    s.classList.remove("active");
  });
  hideWrappedPrompt();

  const seq = document.getElementById("wrappedSequence");
  const slideContainer = document.getElementById("wrappedSlide");

  // calcular stats
  const stats = computeUserStats(username, data);

  // construir slides
  const slides = [];
  slides.push({
    type: "intro",
    title: "¿Estás listo para tu SESA Wrapped?",
    subtitle: `Esto es lo más destacado de ${username} este año.`,
  });
  slides.push({
    type: "data",
    key: "messages",
    title: "Mensajes totales",
    value: stats.messages.toLocaleString(),
    gradient: "grad-habladores",
  });
  slides.push({
    type: "data",
    key: "multimedia",
    title: "Multimedia enviados",
    value: stats.multimedia,
    gradient: "grad-multimedia",
  });
  slides.push({
    type: "data",
    key: "sesas",
    title: 'Veces que dijiste "sesa"',
    value: stats.sesas,
    gradient: "grad-seseros",
  });
  slides.push({
    type: "data",
    key: "nocturna",
    title: "Mensajes de madrugada",
    value: stats.nocturna,
    gradient: "grad-noche",
  });
  slides.push({
    type: "data",
    key: "topHour",
    title: "Hora más activa",
    value: stats.topHour,
    gradient: "grad-hora",
  });
  slides.push({
    type: "data",
    key: "favoriteEmoji",
    title: "Emoji favorito",
    value: stats.favoriteEmoji || "—",
    gradient: "grad-emojis",
  });
  slides.push({
    type: "final",
    title: "Resumen final",
    subtitle: stats.summary,
    gradient: "grad-seseros",
  });

  let current = 0;

  // render slide por índice
  function renderSlide(i) {
    current = i;
    const s = slides[i];

    // Elegir color de botones según el gradiente del slide
    const buttonClass =
      s.gradient === "grad-habladores"
        ? "btn-grad-habladores"
        : s.gradient === "grad-multimedia"
        ? "btn-grad-multimedia"
        : s.gradient === "grad-seseros"
        ? "btn-grad-seseros"
        : s.gradient === "grad-emojis"
        ? "btn-grad-emojis"
        : s.gradient === "grad-hora"
        ? "btn-grad-hora"
        : s.gradient === "grad-noche"
        ? "btn-grad-noche"
        : "btn-grad-seseros"; // fallback elegante

    slideContainer.innerHTML = `<div class="wrapped-sequence-inner"></div>`;
    const inner = slideContainer.querySelector(".wrapped-sequence-inner");

    // aplicar gradiente al contenedor
    seq.className = "wrapped-sequence d-flex";
    if (s.gradient) seq.classList.add(s.gradient);

    // crear slide
    const el = document.createElement("div");

    // Animaciones dinámicas
    let animationClass = "";
    if (s.type === "intro") {
      animationClass = "animate__animated animate__fadeInDown";
    } else if (s.type === "data") {
      const directions = [
        "animate__fadeInLeft",
        "animate__fadeInRight",
        "animate__fadeInUp",
        "animate__fadeInDown",
      ];
      animationClass = "animate__animated " + directions[i % directions.length];
    } else if (s.type === "final") {
      animationClass = "animate__animated animate__zoomIn";
    }

    el.className = `wrapped-slide ${animationClass}`;

    // TEXTOS EXTRA SEGÚN EL TIPO DE DATO
    let extraText = "";
    switch (s.key) {
      case "messages":
        extraText =
          "Esta es la cantidad de mensajes que has mandado durante todo el año.";
        break;

      case "multimedia":
        extraText =
          "Esta es la cantidad de imágenes, audios, stickers y demás que has enviado.";
        break;

      case "sesas":
        extraText =
          "Esta es la cantidad de veces que has dicho de salir por el grupo.";
        break;

      case "nocturna":
        extraText =
          "Esta es la cantidad de mensajes que has mandado entre las 00:00 y las 06:00.";
        break;

      case "topHour":
        extraText =
          "Esta es la hora en la que más mensajes has enviado durante todo el año.";
        break;

      case "favoriteEmoji":
        extraText = "Este es el emoji que más has usado.";
        break;
    }

    // contenido según tipo
    if (s.type === "intro") {
      el.innerHTML = `
      <div class="slide-title">${escapeHtml(s.title)}</div>
      <div class="slide-sub">${escapeHtml(s.subtitle)}</div>
      <div class="slide-value">${escapeHtml(username)}</div>
      <div class="slide-controls">
        <button class="btn intro-next-btn" id="slideNext">Siguiente</button>
      </div>
    `;

      slideContainer.appendChild(el);
      document.getElementById("slideNext").onclick = () => goNext();
    } else if (s.type === "data") {
      el.innerHTML = `
      <div class="slide-title">${escapeHtml(s.title)}</div>
      <div class="slide-value">${escapeHtml(String(s.value))}</div>
      <div class="slide-extra">${extraText}</div>

      <div class="slide-controls">
        <button class="btn ${buttonClass}" id="slidePrev">Atrás</button>
        <button class="btn ${buttonClass}" id="slideNext">Siguiente</button>
      </div>
    `;

      slideContainer.appendChild(el);
      document.getElementById("slidePrev").onclick = () => goPrev();
      document.getElementById("slideNext").onclick = () => goNext();
    } else if (s.type === "final") {
      renderFinalSummary(stats);
    }
  }

  function goNext() {
    if (current < slides.length - 1) renderSlide(current + 1);
  }
  function goPrev() {
    if (current > 0) renderSlide(current - 1);
  }

  // mostrar secuencia
  seq.classList.remove("d-none");
  document.body.style.overflow = "hidden";
  renderSlide(0);

  // función para cerrar secuencia (si la necesitas)
 window.closeWrappedSequence = function () {
  seq.classList.add("d-none");
  document.body.style.overflow = "";
  seq.className = "wrapped-sequence d-none";

  // ✅ Mostrar el menú principal
  document.getElementById("homeGrid")?.classList.remove("d-none");
  document.getElementById("mainMenu")?.classList.remove("d-none");
  document.getElementById("mainTitle")?.classList.remove("d-none");
};

}

/* Renderiza el gráfico final usando exactamente los datos/opciones del chart "mensajes por mes" */
function renderFinalChartSameAsMensajesMes(data) {
  // destruir instancia previa si existe
  if (window.wrappedFinalChart) {
    try {
      window.wrappedFinalChart.destroy();
    } catch (e) {}
    window.wrappedFinalChart = null;
  }

  const canvas = document.getElementById("wrappedFinalChart");
  if (!canvas) return;

  // Usamos mensajes_por_mes (igual que el chart principal)
  const labels = (data.mensajes_por_mes || []).map((m) => m.mes);
  const values = (data.mensajes_por_mes || []).map((m) => m.count);

  // Opciones coherentes con el resto de la app
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: "#fff" }, grid: { display: false } },
      y: {
        ticks: { color: "#fff" },
        grid: { color: "rgba(255,255,255,0.06)" },
      },
    },
  };

  window.wrappedFinalChart = new Chart(canvas.getContext("2d"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: "rgba(79,218,104,0.95)",
          borderRadius: 6,
        },
      ],
    },
    options,
  });
}

/**
 * computeUserStats: extrae datos del JSON para un usuario
 * Devuelve un objeto con: messages, multimedia, sesas, nocturna, topHour, favoriteEmoji, summary
 */
function computeUserStats(username, data) {

  
  // mensajes totales: buscar en usuarios_completos o top_habladores
  const userEntry = (data.usuarios_completos || []).find(
    (u) => u.usuario === username
  ) ||
    (data.top_habladores || []).find((u) => u.usuario === username) || {
      count: 0,
    };

  const messages = userEntry.count || 0;

  // multimedia: buscar en top_multimedia
  const mm = (data.top_multimedia || []).find((u) => u.usuario === username);
  const multimedia = mm ? mm.count : 0;

  // sesas: buscar en top_seseros
  const ss = (data.top_seseros || []).find((u) => u.usuario === username);
  const sesas = ss ? ss.count : 0;

  // madrugada: usuarios_madrugada
  const nm = (data.usuarios_madrugada || []).find(
    (u) => u.usuario === username
  );
  const nocturna = nm ? nm.count : 0;

// Emoji favorito del usuario
const favEmojiEntry = (data.emoji_favorito || []).find(
  (e) => e.usuario === username
);

const favoriteEmoji = favEmojiEntry ? favEmojiEntry.emoji : "—";


  // hora más activa: buscar en mensajes_por_hora por hora con mayor count global,
  // pero para personalizar podríamos no tener por-usuario por hora; en su defecto,
  // mostramos la hora global más activa para el grupo.
  let topHour = "—";
  if (data.mensajes_por_hora && data.mensajes_por_hora.length) {
    const top = [...data.mensajes_por_hora].sort(
      (a, b) => b.count - a.count
    )[0];
    topHour = `${top.hora}:00`;
  }

  // resumen corto
  const summaryParts = [];

  return {
    messages,
    multimedia,
    sesas,
    nocturna,
    topHour,
    favoriteEmoji,
    summary: summaryParts.join(" · "),
  };
}

/* Util: escapar texto para evitar inyección en innerHTML */
function escapeHtml(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderFinalSummary(stats) {
  const slideContainer = document.getElementById("wrappedSlide");
  if (!slideContainer) return;

  slideContainer.innerHTML = `
    <div class="wrapped-sequence-inner"></div>
  `;
  const inner = slideContainer.querySelector(".wrapped-sequence-inner");

  const slide = document.createElement("div");
  slide.className = "wrapped-slide animate__animated animate__zoomIn";

  slide.innerHTML = `
    <div class="slide-title">Resumen final</div>

    <div id="finalSummaryGrid"></div>

    <div class="slide-controls" style="margin-top:18px;">
  <button class="btn btn-return btn-lg" id="wrappedReturnBtn">Ver la app</button>
</div>

  `;

  inner.appendChild(slide);

  const grid = slide.querySelector("#finalSummaryGrid");

  const items = [
    {
      label: "Mensajes totales",
      value: stats.messages.toLocaleString(),
      gradient: "grad-habladores",
    },
    {
      label: "Multimedia enviados",
      value: stats.multimedia,
      gradient: "grad-multimedia",
    },
    { label: "Veces 'sesa'", value: stats.sesas, gradient: "grad-seseros" },
    {
      label: "Mensajes madrugada",
      value: stats.nocturna,
      gradient: "grad-noche",
    },
    { label: "Hora más activa", value: stats.topHour, gradient: "grad-hora" },
    {
      label: "Emoji favorito",
      value: stats.favoriteEmoji || "—",
      gradient: "grad-emojis",
    },
  ];

  items.forEach((it, i) => {
    const card = document.createElement("div");
    card.className = `final-card ${it.gradient} animate__animated animate__fadeInUp`;
    card.style.animationDelay = `${i * 0.12}s`;

    card.innerHTML = `
      <div class="label">${escapeHtml(it.label)}</div>
      <div class="value">${escapeHtml(String(it.value))}</div>
    `;

    grid.appendChild(card);
  });

  // BOTÓN VER LA APP (PUNTO 3 IMPLEMENTADO)
  document.getElementById("wrappedReturnBtn").onclick = () => {
    closeWrappedSequence(); // Cierra la secuencia tipo Wrapped
    volverMenu(); // Oculta cualquier sección activa
    document.getElementById("homeGrid").classList.remove("d-none"); // Muestra la nueva pantalla principal
  };
}

function cambiarUsuario() {
  // 1. Borrar usuario guardado
  localStorage.removeItem("sesa_user");

  // 2. Ocultar cualquier sección abierta
  document.querySelectorAll(".seccion").forEach((s) => {
    s.classList.add("d-none");
    s.classList.remove("active");
  });

  // 3. Mostrar el prompt de selección
  showWrappedPrompt();

  // 4. Permitir scroll si estaba bloqueado
  document.body.style.overflow = "";
}

async function exportToSocials(sectionId) {
  try {
    const original = document.getElementById(sectionId);
    if (!original) return;

    const clone = original.cloneNode(true);
    clone.classList.add("capture-mode");
    clone.style.position = "absolute";
    clone.style.top = "-9999px";
    clone.style.left = "0";
    clone.style.width = original.offsetWidth + "px";
    document.body.appendChild(clone);

    const canvas = await html2canvas(clone, {
      backgroundColor: "#121212",
      scale: 2,
      useCORS: true
    });

    document.body.removeChild(clone);

    const dataUrl = canvas.toDataURL("image/png");
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], `${sectionId}.png`, { type: "image/png" });

    // 1) Si soporta compartir archivos → perfecto
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: "SESA Wrapped",
        text: "Mira esta estadística del grupo",
        files: [file]
      });
      return;
    }

    // 2) Si no soporta archivos pero sí texto
    if (navigator.share) {
      await navigator.share({
        title: "SESA Wrapped",
        text: "Mira esta estadística del grupo"
      });
      return;
    }

    // 3) Fallback → descargar imagen
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${sectionId}.png`;
    link.click();

  } catch (err) {
    console.error("Error al compartir:", err);
  }
}
