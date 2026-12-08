const profile = {
  name: "Alip Rivan Maulana",
  campus: "Politeknik Negeri Indramayu",
  email: "aliprivanm@gmail.com",
  github: "https://github.com/AlipRivanMaulana",
  linkedin: "https://www.linkedin.com/in/alip-rivan-maulana-2a2188454/"
};

/* Foto profil: simpan sebagai foto-profil.jpg (atau .jpeg / .png / .webp)
   di folder yang sama dengan index.html. */
const PHOTO_FILES = [
  "foto-profil.jpg",
  "foto-profil.jpeg",
  "foto-profil.png",
  "foto-profil.webp"
];

const modules = [
  {
    id: 1,
    title: "Present Tense & Passive Voice",
    category: "Grammar · My group's paper",
    type: "grammar",
    symbol: "is V3",
    desc: "My group's paper on Simple Present Tense and how active sentences become passive with am / is / are + V3.",
    detail: "Our group paper explained that Simple Present describes habits, general facts, and repeated activities, then showed step by step how an active sentence turns into a passive one. Written and presented with Annajmu Tsaqieb and Daffandra Ezra Faiq.",
    highlights: [
      "Simple Present: Subject + V1 (add -s/-es for he, she, it); negative uses do/does + not.",
      "Passive pattern: Object + am/is/are + V3 + by + Subject.",
      "Practised the 5-step change: find subject, verb, object, move the object, use V3, add the right 'to be'.",
      "Example: The students clean the classroom → The classroom is cleaned by the students."
    ],
    tech: ["Simple Present", "Passive Voice", "V3", "Active vs Passive"]
  },
  {
    id: 2,
    title: "Past Tenses & Passive Voice",
    category: "Grammar · Group 2",
    type: "grammar",
    symbol: "V2",
    desc: "The four past tenses, when to use each one, and how past events are described in the passive.",
    detail: "This topic compared four ways to talk about the past. Each tense has its own formula for positive, negative, and question sentences, which helped me choose the right form for the time relationship between two actions.",
    highlights: [
      "Simple Past: Subject + V2 — I visited my grandmother yesterday.",
      "Past Continuous: was/were + V-ing — I was studying at 8 p.m. yesterday.",
      "Past Perfect: had + V3 — I had finished my homework before dinner.",
      "Past Perfect Continuous: had been + V-ing — She had been waiting for an hour before I arrived."
    ],
    tech: ["Simple Past", "Past Continuous", "Past Perfect", "Passive"]
  },
  {
    id: 3,
    title: "Future Tenses & Passive Voice",
    category: "Grammar · Group 4",
    type: "grammar",
    symbol: "will",
    desc: "Talking about future plans and predictions with 'will' and 'be going to', then turning them into passive sentences.",
    detail: "This topic separated spontaneous decisions and promises from plans that are already made, and showed how the passive voice works in the simple future.",
    highlights: [
      "Will: for spontaneous decisions, promises, and predictions — I will visit my grandmother tomorrow.",
      "Be going to: for planned actions or predictions with evidence — We are going to buy a new car next week.",
      "Passive future: Object + will be + V3 + by + Subject.",
      "Example: She will write a letter → A letter will be written by her."
    ],
    tech: ["Will", "Be going to", "Passive Future", "Irregular V3"]
  },
  {
    id: 4,
    title: "Grammar & Sentence Structure",
    category: "Grammar · Group 1",
    type: "grammar",
    symbol: "S+V",
    desc: "Building clear sentences: simple, compound, complex, and compound-complex patterns, and the errors to avoid.",
    detail: "Mastering sentence structure is key to fluency in both speaking and writing. This topic gave me a map of how clauses fit together and how to spot common mistakes in my own sentences.",
    highlights: [
      "Simple: one independent clause — She studies English every night.",
      "Compound: two clauses joined with FANBOYS (for, and, nor, but, or, yet, so).",
      "Complex: an independent clause plus a dependent clause — She stayed at home because it was raining.",
      "Common errors: run-on sentences, sentence fragments, and subject-verb mismatch (He go → He goes)."
    ],
    tech: ["Clauses", "FANBOYS", "Run-on", "Agreement"]
  },
  {
    id: 5,
    title: "Reading Comprehension",
    category: "Reading · Groups 5 & 6",
    type: "reading",
    symbol: "skim",
    desc: "Strategies and question types for understanding a text and answering questions accurately.",
    detail: "Reading comprehension is more than reading words: it is connecting them into meaning. Two group papers gave me both the strategies and a practice text to apply them to.",
    highlights: [
      "Look for the main idea, supporting information, specific information, and inference.",
      "Question types: main idea, topic, detail, inference, reference, vocabulary, and purpose / moral value.",
      "Skimming gets the general idea; scanning finds specific facts.",
      "Read the questions first, notice keywords, and use context to guess unfamiliar words."
    ],
    tech: ["Skimming", "Scanning", "Inference", "Main idea"]
  },
  {
    id: 6,
    title: "Speaking & Writing",
    category: "Communication · Group 12",
    type: "communication",
    symbol: "Hi!",
    desc: "The four keys of good speaking, the four stages of the writing process, and how the two skills differ.",
    detail: "This topic introduced speaking and writing as productive skills and gave me simple models to copy: a short self-introduction and a one-paragraph description.",
    highlights: [
      "Four keys to speaking: fluency, accuracy, pronunciation, and body language.",
      "Writing process: prewrite, draft, revise, edit.",
      "A good paragraph has a topic sentence, supporting details, unity, and a concluding sentence.",
      "Common fix: 'I am agree' → 'I agree' (agree is already a verb)."
    ],
    tech: ["Self-introduction", "Paragraph", "Fluency", "Editing"]
  },
  {
    id: 7,
    title: "Confidence & Professional Writing",
    category: "Communication · Groups 10 & 11",
    type: "communication",
    symbol: "@",
    desc: "Overcoming speaking anxiety and writing professional emails and job application letters.",
    detail: "These topics connect the emotional side of speaking with the practical side of workplace writing: how to speak with more confidence, and how to write messages that are clear, polite, and complete.",
    highlights: [
      "Speaking anxiety grows from low self-confidence, pressure for perfection, past negative experiences, and a critical environment.",
      "Strategies: practise in small groups, prepare key points, record yourself, and see mistakes as part of learning.",
      "Email structure: subject line, greeting, opening, main message, closing, signature.",
      "Fix: 'Please attend the meeting tomorrow' → add the purpose, date, time, and place. Application letters follow the 7 Cs (clear, concise, concrete, correct, coherent, complete, courteous)."
    ],
    tech: ["Speaking anxiety", "Email", "Job letter", "7 Cs"]
  },
  {
    id: 8,
    title: "Technical Vocabulary",
    category: "Vocabulary · Groups 7 & 8",
    type: "vocabulary",
    symbol: "bug",
    desc: "Why precise technical terms matter in IT and daily life, and how to learn them.",
    detail: "Technical vocabulary has specific meanings in specific fields. In IT, a 'bug' is a program error, not an insect, so knowing the exact term prevents misunderstanding when reading manuals or writing reports.",
    highlights: [
      "Three types: single technical words, compound words, and abbreviations or acronyms.",
      "Terms are context-bound, fixed in meaning, and formal.",
      "Daily-life examples: stamina, emissions, protein, diagnosis, dosage.",
      "Study routine: use context, analyse word parts, review a vocabulary notebook, and apply terms in real reading and writing."
    ],
    tech: ["IT terms", "Context", "Acronyms", "Glossary"]
  }
];

const $ = (s) => document.querySelector(s);

function toast(msg) {
  const t = $("#toast");

  if (!t) return;

  t.textContent = msg;
  t.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    t.classList.remove("show");
  }, 2600);
}

function renderProjects(filter = "all") {
  const grid = $("#projects-grid");

  if (!grid) return;

  const list = modules.filter(
    (p) => filter === "all" || p.type === filter
  );

  grid.innerHTML = list.map((p) => `
    <article class="project">
      <div class="project-top">
        <span class="project-type">${p.category}</span>
        <span class="project-number">${String(p.id).padStart(2, "0")} / ${String(modules.length).padStart(2, "0")}</span>
      </div>

      <div class="project-visual">
        <div class="project-symbol">${p.symbol}</div>
      </div>

      <div class="project-body">
        <h3>${p.title}</h3>

        <p>${p.desc}</p>

        <div class="project-foot">
          <div class="chips">
            ${p.tech
              .slice(0, 3)
              .map((t) => `<span>${t}</span>`)
              .join("")}
          </div>

          <button
            class="detail-btn"
            data-project="${p.id}"
          >
            Details ↗
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function openModal(id) {
  const p = modules.find((x) => x.id === id);

  if (!p) return;

  if ($("#modal-category")) {
    $("#modal-category").textContent = p.category;
  }

  if ($("#modal-title")) {
    $("#modal-title").textContent = p.title;
  }

  if ($("#modal-description")) {
    $("#modal-description").textContent = p.detail;
  }

  if ($("#modal-highlights")) {
    $("#modal-highlights").innerHTML =
      p.highlights
        .map((x) => `<li>${x}</li>`)
        .join("");
  }

  if ($("#modal-tags")) {
    $("#modal-tags").innerHTML =
      p.tech
        .map((x) => `<span>${x}</span>`)
        .join("");
  }

  if ($("#project-modal")) {
    $("#project-modal").classList.add("show");
  }
}

function closeModal(id) {
  const modal = $(id);

  if (modal) {
    modal.classList.remove("show");
  }
}

function applyProfile() {
  [
    "nav-name",
    "hero-name",
    "footer-name"
  ].forEach((id) => {
    const el = $("#" + id);

    if (el) {
      el.textContent = profile.name;
    }
  });

  if ($("#about-campus")) {
    $("#about-campus").textContent = profile.campus;
  }

  if ($("#edu-campus")) {
    $("#edu-campus").textContent =
      profile.campus +
      " — D3 Informatics Engineering, Class 1D. English course taught by Mr. Didi, M.Pd., Gr.";
  }

  if ($("#github-link")) {
    $("#github-link").href =
      profile.github || "https://github.com";
  }

  if ($("#linkedin-link")) {
    $("#linkedin-link").href =
      profile.linkedin || "https://linkedin.com";
  }

  document.title =
    profile.name + " — English Learning Portfolio";
}


/* =========================
   PROJECT DETAILS
========================= */

const projectsGrid = $("#projects-grid");

if (projectsGrid) {
  projectsGrid.addEventListener("click", (e) => {
    const button = e.target.closest("[data-project]");

    if (button) {
      openModal(Number(button.dataset.project));
    }
  });
}


/* =========================
   PROJECT FILTER
========================= */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {

    document
      .querySelectorAll(".filter")
      .forEach((x) => {
        x.classList.remove("active");
      });

    button.classList.add("active");

    renderProjects(button.dataset.filter);
  });
});


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = $("#theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    try {
      localStorage.setItem(
        "portfolio-theme",
        document.body.classList.contains("dark")
          ? "dark"
          : "light"
      );
    } catch (error) {}
  });
}

try {
  if (localStorage.getItem("portfolio-theme") === "dark") {
    document.body.classList.add("dark");
  }
} catch (error) {}


/* =========================
   MOBILE MENU
========================= */

const menuToggle = $("#menu-toggle");
const navLinks = $("#navlinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks
    .querySelectorAll("a")
    .forEach((a) => {

      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });

    });
}


/* =========================
   PROJECT MODAL
========================= */

const modalClose = $("#modal-close");

if (modalClose) {
  modalClose.addEventListener("click", () => {
    closeModal("#project-modal");
  });
}

const projectModal = $("#project-modal");

if (projectModal) {

  projectModal.addEventListener("click", (e) => {

    if (e.target.id === "project-modal") {
      closeModal("#project-modal");
    }

  });

}


/* =========================
   CUSTOMIZE PROFILE
========================= */

const customizeOpen = $("#customize-open");

if (customizeOpen) {

  customizeOpen.addEventListener("click", () => {

    if ($("#edit-name")) {
      $("#edit-name").value = profile.name;
    }

    if ($("#edit-campus")) {
      $("#edit-campus").value = profile.campus;
    }

    if ($("#edit-email")) {
      $("#edit-email").value = profile.email;
    }

    if ($("#edit-github")) {
      $("#edit-github").value = profile.github;
    }

    if ($("#edit-linkedin")) {
      $("#edit-linkedin").value =
        profile.linkedin;
    }

    if ($("#custom-modal")) {
      $("#custom-modal").classList.add("show");
    }

  });

}


/* =========================
   CUSTOM MODAL
========================= */

const customClose = $("#custom-close");

if (customClose) {

  customClose.addEventListener("click", () => {
    closeModal("#custom-modal");
  });

}

const customModal = $("#custom-modal");

if (customModal) {

  customModal.addEventListener("click", (e) => {

    if (e.target.id === "custom-modal") {
      closeModal("#custom-modal");
    }

  });

}


/* =========================
   CUSTOM PROFILE FORM
========================= */

const customForm = $("#custom-form");

if (customForm) {

  customForm.addEventListener("submit", (e) => {

    e.preventDefault();

    if ($("#edit-name")) {
      profile.name =
        $("#edit-name").value.trim();
    }

    if ($("#edit-campus")) {
      profile.campus =
        $("#edit-campus").value.trim();
    }

    if ($("#edit-email")) {
      profile.email =
        $("#edit-email").value.trim();
    }

    if ($("#edit-github")) {
      profile.github =
        $("#edit-github").value.trim();
    }

    if ($("#edit-linkedin")) {
      profile.linkedin =
        $("#edit-linkedin").value.trim();
    }

    applyProfile();

    closeModal("#custom-modal");

    toast("Profile updated");

  });

}


/* =========================
   COPY EMAIL
========================= */

const emailCopy = $("#email-copy");

if (emailCopy) {

  emailCopy.addEventListener(
    "click",
    async (e) => {

      e.preventDefault();

      try {

        await navigator.clipboard.writeText(
          profile.email
        );

        toast("Email copied");

      } catch {

        toast(profile.email);

      }

    }
  );

}


/* =========================
   CONTACT FORM
========================= */

const contactForm = $("#contact-form");

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    (e) => {

      e.preventDefault();

      const name =
        $("#sender-name")?.value.trim() || "";

      const email =
        $("#sender-email")?.value.trim() || "";

      const message =
        $("#sender-message")?.value.trim() || "";

      const subject = encodeURIComponent(
        "Portfolio inquiry from " + name
      );

      const body = encodeURIComponent(
        "From: " +
        name +
        " (" +
        email +
        ")\n\n" +
        message
      );

      window.location.href =
        "mailto:" +
        profile.email +
        "?subject=" +
        subject +
        "&body=" +
        body;

    }
  );

}


/* =========================
   ESCAPE KEY
========================= */

window.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    closeModal("#project-modal");

    closeModal("#custom-modal");

  }

});


/* =========================
   YEAR
========================= */

if ($("#year")) {
  $("#year").textContent =
    new Date().getFullYear();
}


/* =========================
   INITIALIZE
========================= */

renderProjects();
applyProfile();

/* =========================
   PROFILE PHOTO
========================= */

const photoImg = $("#profile-photo");
const photoPlaceholder = $("#portrait-placeholder");
const photoInput = $("#edit-photo");
const PHOTO_KEY = "portfolio-profile-photo";

function showPhoto(src) {
  if (!photoImg || !src) return;
  photoImg.src = src;
  photoImg.hidden = false;
  if (photoPlaceholder) photoPlaceholder.hidden = true;
}

function hidePhoto() {
  if (!photoImg) return;
  photoImg.hidden = true;
  photoImg.removeAttribute("src");
  if (photoPlaceholder) photoPlaceholder.hidden = false;
}

function loadPhotoFile(index = 0) {
  if (index >= PHOTO_FILES.length) return;
  const probe = new Image();
  probe.onload = () => showPhoto(PHOTO_FILES[index]);
  probe.onerror = () => loadPhotoFile(index + 1);
  probe.src = PHOTO_FILES[index];
}

function initPhoto() {
  let saved = null;
  try {
    saved = localStorage.getItem(PHOTO_KEY);
  } catch (error) {}

  if (saved) {
    showPhoto(saved);
  } else {
    loadPhotoFile();
  }
}

if (photoInput) {
  photoInput.addEventListener("change", () => {
    const file = photoInput.files && photoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast("Please choose an image file");
      photoInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      showPhoto(reader.result);
      try {
        localStorage.setItem(PHOTO_KEY, reader.result);
        toast("Photo saved in this browser");
      } catch (error) {
        toast("Photo is too large to save. Try a smaller image");
      }
    };
    reader.readAsDataURL(file);
  });
}

const resetPhoto = $("#reset-photo");

if (resetPhoto) {
  resetPhoto.addEventListener("click", () => {
    try {
      localStorage.removeItem(PHOTO_KEY);
    } catch (error) {}
    if (photoInput) photoInput.value = "";
    hidePhoto();
    loadPhotoFile();
    toast("Uploaded photo removed");
  });
}

initPhoto();
