document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const currentSection = document.getElementById("currentSection");
  const sidebar = document.getElementById("sidebar");

  function showPage(name) {
    const target = document.getElementById(`page-${name}`);

    if (!target) return;

    pages.forEach(page => {
      page.classList.toggle("active", page === target);
    });

    navButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === name
      );
    });

    const activeButton = document.querySelector(
      `.nav-link[data-page="${name}"]`
    );

    if (activeButton) {
      currentSection.textContent = activeButton.textContent.trim();
    }

    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.go);
    });
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  const search = document.getElementById("courseSearch");

  if (search) {
    search.addEventListener("input", () => {
      const query = search.value.toLowerCase();

      document.querySelectorAll("#courseRows tr").forEach(row => {
        row.hidden = !row.dataset.search.includes(query);
      });
    });
  }
});
const loginForm = document.getElementById("demo-login");
const loginScreen = document.getElementById("login-screen");

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  loginScreen.style.display = "none";
});

document.getElementById("cancelar").addEventListener("click", function() {
  loginForm.reset();
});
function toggleGrade(button) {
  const course = button.closest(".course-grade");
  course.classList.toggle("open");
}
const evaDimensions = [
  {
    title: "Dimensión Tecnológica",
    description: "Corresponde a la infraestructura digital y al soporte técnico que hacen posible el funcionamiento del espacio virtual. Ejemplo: Plataforma, Incluye el sistema de gestión de aprendizaje (LMS como Moodle o Canvas), servidores, conectividad y compatibilidad con distintos dispositivos."
  },
  {
    title: "Dimensión Pedagógica",
    description: "Define el modelo educativo y cómo se produce el aprendizaje dentro del entorno. Ejemplo: Enfoque, Establece los objetivos, las metodologías de enseñanza (como el aprendizaje colaborativo o autónomo) y el diseño de las actividades didácticas."
  },
  {
    title: "Dimensión Comunicativa",
    description: "Se centra en las dinámicas de interacción e intercambio de información entre todos los participantes del proceso. Ejemplo: Herramientas asincrónicas, Facilitan la participación en tiempos diferidos a través de foros de debate, mensajería interna y tableros de anuncios."
  },
  {
    title: "Dimensión Organizativa",
    description: "Abarca la planificación, gestión y estructura operativa necesaria para que el curso funcione con orden. Ejemplo:Roles y gestión académica, Administra las matrículas, los permisos de acceso (administrador, tutor, estudiante) y el cumplimiento de normativas institucionales."
  },
  {
    title: "Dimensión Evaluativa",
    description: "Engloba los mecanismos para medir el progreso académico de los estudiantes y la efectividad del propio entorno. Ejemplo: Seguimiento del aprendizaje, Incluye rúbricas, cuestionarios en línea, entrega de tareas, portafolios digitales y retroalimentación continua del docente."
  }
];

document.querySelectorAll(".eva-button").forEach(button => {
  button.addEventListener("click", () => {

    const index = Number(button.dataset.index);
    const dimension = evaDimensions[index];

    const panel = document.getElementById("eva-description");

    panel.innerHTML = `
      <div class="eva-icon">⌬</div>
      <h2>${dimension.title}</h2>
      <p>${dimension.description}</p>
    `;

    document.querySelectorAll(".eva-button").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});