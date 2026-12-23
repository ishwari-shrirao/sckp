
/* =========================================
   SCKP WARUD - WEBSITE FUNCTIONALITY
========================================= */

/* 1. LANGUAGE SWITCHING */

function setLanguage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-mr][data-en]").forEach(element => {
    element.textContent =
      language === "en"
        ? element.getAttribute("data-en")
        : element.getAttribute("data-mr");
  });

  document.querySelectorAll(".language-switch button").forEach(button => {
    button.classList.toggle(
      "active",
      button.textContent.trim() === (language === "en" ? "English" : "मराठी")
    );
  });

  localStorage.setItem("sckp-language", language);
}

/* Restore the previously selected language */

const savedLanguage = localStorage.getItem("sckp-language") || "mr";
setLanguage(savedLanguage);


/* 2. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("show");
    menuToggle.textContent = mainNav.classList.contains("show") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
      menuToggle.textContent = "☰";
    });
  });
}


/* 3. ACADEMY PHOTO GALLERY */

/*
  These filenames are based on the images previously
  shown in your project screenshots.
*/

const galleryData = [

  // SHOOTING
  {
    name: "Screenshot 2026-11-04 160529.png",
    category: "shooting",
    title: "१० मीटर एअर रायफल सराव सत्र"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.34.18 PM.jpeg",
    category: "shooting",
    title: "नेमबाजी सराव"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.04 PM.jpeg",
    category: "shooting",
    title: "शूटिंग प्रशिक्षण"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.04 PM (1).jpeg",
    category: "shooting",
    title: "इनडोअर शूटिंग रेंज"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.05 PM.jpeg",
    category: "shooting",
    title: "नेमबाजी प्रशिक्षण"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.05 PM (1).jpeg",
    category: "shooting",
    title: "सराव सत्र"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.06 PM.jpeg",
    category: "shooting",
    title: "नेमबाजी क्षणचित्रे"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.06 PM (1).jpeg",
    category: "shooting",
    title: "शूटिंग सराव"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.39.07 PM.jpeg",
    category: "shooting",
    title: "शूटिंग प्रशिक्षण"
  },

  // ARCHERY
  {
    name: "WhatsApp Image 2026-10-24 at 12.15.00 PM (1).jpeg",
    category: "archery",
    title: "आर्चरी प्रशिक्षण"
  },

  // ACHIEVEMENTS
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.57 PM.jpeg",
    category: "achievements",
    title: "राष्ट्रीय स्तरावरील यश"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.57 PM (1).jpeg",
    category: "achievements",
    title: "खेळाडूंचा गौरव"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.57 PM (2).jpeg",
    category: "achievements",
    title: "पदक विजेते खेळाडू"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.34.04 PM.jpeg",
    category: "achievements",
    title: "क्रीडा क्षेत्रातील यश"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 12.34.06 PM.jpeg",
    category: "achievements",
    title: "खेळाडूंचे यश"
  },

  // NEWSPAPER
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.33 PM.jpeg",
    category: "press",
    title: "लोकमत वृत्तपत्र प्रसिद्धी"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.33 PM (1).jpeg",
    category: "press",
    title: "दैनिक भास्कर प्रसिद्धी"
  },
  {
    name: "WhatsApp Image 2026-10-24 at 1.50.33 PM (2).jpeg",
    category: "press",
    title: "वृत्तपत्र कात्रण"
  }

];

const galleryGrid = document.getElementById("galleryGrid");

function createGallery() {
  if (!galleryGrid) return;

  galleryGrid.innerHTML = "";

  galleryData.forEach(item => {
    const card = document.createElement("div");
    card.className = "gallery-item";
    card.dataset.category = item.category;

    const image = document.createElement("img");
    image.src = "assets/images/" + item.category + "/" + encodeURIComponent(item.name);
    image.alt = item.title;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      console.warn("Image not found:", image.src);
      card.remove();
    });

    card.appendChild(image);

    card.addEventListener("click", () => {
      openImageViewer(image.src, "");
    });

    galleryGrid.appendChild(card);
  });
}

createGallery();


/* 3B. ACHIEVEMENTS PHOTO GRID */

const achievementPhotos = [
  "WhatsApp Image 2026-10-24 at 1.50.33 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.33 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.33 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.35 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.36 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.36 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.37 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.38 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.40 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.40 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.44 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.44 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.45 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.45 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.45 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.46 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.46 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.47 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.47 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.47 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.48 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.48 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.52 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.52 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.52 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.53 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.53 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.53 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.54 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.54 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.55 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.55 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.55 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.56 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.56 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.56 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.57 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.57 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.58 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.58 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.58 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.59 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.59 PM (2).jpeg",
  "WhatsApp Image 2026-10-24 at 1.50.59 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 1.51.00 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 1.51.00 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 12.34.04 PM.jpeg",
  "WhatsApp Image 2026-10-24 at 12.34.06 PM (1).jpeg",
  "WhatsApp Image 2026-10-24 at 12.34.06 PM.jpeg"
];

const achievementsPhotosGrid = document.getElementById("achievementsPhotosGrid");

function createAchievementsPhotos() {
  if (!achievementsPhotosGrid) return;

  achievementsPhotosGrid.innerHTML = "";

  achievementPhotos.forEach((filename, index) => {
    const card = document.createElement("article");
    card.className = "achievement-photo-card";

    const image = document.createElement("img");
    image.src = "assets/images/achievements/" + encodeURIComponent(filename);
    image.alt = "Achievement " + (index + 1);
    image.loading = "lazy";

    image.addEventListener("error", () => {
      console.warn("Achievement image not found:", image.src);
      card.remove();
    });

    card.appendChild(image);

    card.addEventListener("click", () => {
      openImageViewer(image.src, "आमचे गौरवशाली यश");
    });

    achievementsPhotosGrid.appendChild(card);
  });
}

createAchievementsPhotos();


/* 4. GALLERY FILTERS */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    document.querySelectorAll(".gallery-item").forEach(item => {
      const shouldShow =
        selectedFilter === "all" ||
        item.dataset.category === selectedFilter;

      item.style.display = shouldShow ? "block" : "none";
    });

  });
});


/* 5. IMAGE VIEWER / LIGHTBOX */

function openImageViewer(imageSource, imageTitle) {

  let viewer = document.getElementById("imageViewer");

  if (!viewer) {
    viewer = document.createElement("div");
    viewer.id = "imageViewer";
    viewer.className = "image-viewer";

    viewer.innerHTML = `
      <button class="viewer-close" aria-label="Close">&times;</button>
      <img class="viewer-image" alt="">
      <p class="viewer-title"></p>
    `;

    document.body.appendChild(viewer);

    viewer.querySelector(".viewer-close").addEventListener("click", () => {
      viewer.classList.remove("open");
    });

    viewer.addEventListener("click", event => {
      if (event.target === viewer) {
        viewer.classList.remove("open");
      }
    });
  }

  viewer.querySelector(".viewer-image").src = imageSource;
  viewer.querySelector(".viewer-title").textContent = imageTitle;
  viewer.classList.add("open");
}


/* 7. ADMISSION FORM - WHATSAPP */

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
  admissionForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!admissionForm.reportValidity()) return;

    const studentName = document.getElementById("studentName").value.trim();
    const studentAge = document.getElementById("studentAge").value;
    const sportChoice = document.getElementById("sportChoice").value;
    const parentPhone = document.getElementById("parentPhone").value.trim();
    const message = document.getElementById("message").value.trim();

    const language = document.documentElement.lang;

    const enquiry = language === "en"
      ? `SPORTS ADMISSION ENQUIRY\n\nStudent Name: ${studentName}\nAge: ${studentAge}\nSport: ${sportChoice}\nParent Mobile: ${parentPhone}\nMessage: ${message}\n\nShiv Chhatrapati Sports Academy, Warud`
      : `क्रीडा प्रवेश चौकशी\n\nविद्यार्थ्याचे नाव: ${studentName}\nवय: ${studentAge}\nखेळ: ${sportChoice}\nपालकांचा मोबाईल: ${parentPhone}\nसंदेश: ${message}\n\nशिवछत्रपती क्रीडा प्रबोधिनी, वरुड`;

    const whatsappURL =
      "https://wa.me/919021978989?text=" + encodeURIComponent(enquiry);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}


/* 8. CLOSE IMAGE VIEWER WITH ESCAPE */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const viewer = document.getElementById("imageViewer");

    if (viewer) {
      viewer.classList.remove("open");
    }
  }
});


/* 9. INITIALIZE WEBSITE */

console.log("SCKP Warud website initialized successfully.");
