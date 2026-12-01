/* ==================================
   LOAD JSON DATA
================================== */

async function loadWebsiteData() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Could not load data.json");
    }

    const data = await response.json();

    displayCourses(data.courses || []);
    displayFaculty(data.faculty || []);
    displayResearch(data.research || []);
    displayNotices(data.notices || []);
  } catch (error) {
    console.error(error);
    document.getElementById("courseContainer").textContent =
      "Website data could not be loaded. Run this site using VS Code Live Server.";
  }
}

/* ==================================
   DYNAMIC COURSE GENERATION
================================== */

function displayCourses(courses) {
  const container = document.getElementById("courseContainer");

  container.innerHTML = courses.map(course => `
    <article class="card">
      <div class="card-icon">${escapeHTML(course.icon)}</div>
      <h3>${escapeHTML(course.name)}</h3>
      <p>${escapeHTML(course.description)}</p>
    </article>
  `).join("");
}

/* ==================================
   DYNAMIC FACULTY GENERATION
================================== */

function displayFaculty(faculty) {
  const container = document.getElementById("facultyContainer");

  container.innerHTML = faculty.map(member => `
    <article class="faculty-card">
      <img
        src="${escapeHTML(member.image)}"
        alt="${escapeHTML(member.name)}"
        onerror="this.onerror=null;this.src='https://placehold.co/125x125/eaf1ff/082b59?text=Faculty';">
      <h3>${escapeHTML(member.name)}</h3>
      <p>${escapeHTML(member.designation)}</p>
      <p>${escapeHTML(member.department)}</p>
      <p>
        <a href="mailto:${encodeURIComponent(member.email)}">
          ${escapeHTML(member.email)}
        </a>
      </p>
    </article>
  `).join("");
}

/* ==================================
   DYNAMIC RESEARCH GENERATION
================================== */

function displayResearch(research) {
  const container = document.getElementById("researchContainer");

  container.innerHTML = research.map(item => `
    <article class="card">
      <div class="card-icon">${escapeHTML(item.icon)}</div>
      <h3>${escapeHTML(item.name)}</h3>
      <p>${escapeHTML(item.description)}</p>
    </article>
  `).join("");
}

/* ==================================
   DYNAMIC NOTICE GENERATION + SEARCH
================================== */

let allNotices = [];

function displayNotices(notices) {
  allNotices = notices;
  renderNotices("");
}

function renderNotices(search = "") {
  const container = document.getElementById("noticeContainer");
  const term = search.trim().toLowerCase();

  const filtered = allNotices.filter(notice =>
    notice.title.toLowerCase().includes(term) ||
    notice.category.toLowerCase().includes(term)
  );

  if (filtered.length === 0) {
    container.innerHTML =
      '<p class="no-result">No announcements found.</p>';
    return;
  }

  container.innerHTML = filtered.map(notice => `
    <article class="notice-item">
      <h3>📢 ${escapeHTML(notice.title)}</h3>
      <small>${escapeHTML(notice.category)} | ${escapeHTML(notice.date)}</small>
    </article>
  `).join("");
}

/* Escape data before inserting it into HTML */
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

document.getElementById("searchNotice").addEventListener("input", event => {
  renderNotices(event.target.value);
});

/* ==================================
   USER AND ADMIN LOGIN POPUP
================================== */

let currentLoginType = "";

const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const loginTitle = document.getElementById("loginTitle");
const loginMessage = document.getElementById("loginMessage");

function openLogin(type) {
  currentLoginType = type;
  loginTitle.textContent = `${type} Login`;
  loginMessage.textContent = "";
  loginForm.reset();
  loginModal.classList.add("is-open");
  loginModal.setAttribute("aria-hidden", "false");
  document.getElementById("loginEmail").focus();
}

function closeLogin() {
  loginModal.classList.remove("is-open");
  loginModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-login]").forEach(button => {
  button.addEventListener("click", () => {
    openLogin(button.dataset.login);
  });
});

document.getElementById("closeLogin").addEventListener("click", closeLogin);

loginModal.addEventListener("click", event => {
  if (event.target === loginModal) closeLogin();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && loginModal.classList.contains("is-open")) {
    closeLogin();
  }
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  /*
    This is only a frontend login interface.
    Do not check or store real passwords in this file.
    Connect this form to a secure server-side authentication API.
    The server must verify the user's role (User or Admin).
  */

  loginMessage.style.color = "#c0392b";
  loginMessage.textContent =
    `${currentLoginType} login interface is ready. Connect a secure authentication backend to sign in.`;
});

/* ==================================
   CURRENT YEAR
================================== */

document.getElementById("year").textContent =
  new Date().getFullYear();

/* ==================================
   BACK TO TOP BUTTON
================================== */

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
  topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==================================
   ACTIVE NAVIGATION
================================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { threshold: 0.25 });

sections.forEach(section => observer.observe(section));

/* ==================================
   START WEBSITE
================================== */

loadWebsiteData();

console.log("Welcome to OUTR School of Computer Sciences Website!");
