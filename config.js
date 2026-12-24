(function (global) {
  "use strict";

  const SITE_CONFIG = {
    "rollNumber": "RU-26-01394",
    "githubUsername": "Kavyajain-22",
    "studentName": "Kavya Jain",
    "profileBio": "I am a passionate and enthusiastic first-year B.Tech student interested in computer science, programming, and technology. I have explored Python, HTML, CSS, JavaScript, Artificial Intelligence, and Digital Electronics. I have also worked on an Attendance Percentage Predictor project, which helped me develop practical programming and problem-solving skills. My goal is to become a skilled IT professional through continuous learning and innovation.",
    "qualifications": [
      "B.Tech in Computer Science and Engineering (AI/ML), Rungta International Skills University (Session 2026 - 2027, 2026 - 2030)",
      "Class 12, Gyanjyoti K.R. Vidyalaya, Nuapada, CBSE (2026)",
      "Class 10, Gyanjyoti K.R. Vidyalaya, Khariar Road, CBSE (2024)"
    ],
    "courseName": "B.Tech in Computer Science and Engineering (AI/ML)",
    "semester": "1st",
    "academicSession": "2026 - 2027",
    "universityName": "Rungta International Skills University",
    "city": "Bhilai, Chhattisgarh",
    "email": "kavya.jain@rungta.org",
    "phone": "+91 72050 14721",
    "studentPhotoPath": "../assets/kavya.jpeg",
    "studentPhotoAlt": "Portrait of Kavya Jain",
    "eventName": "College Technical and Creative Activities",
    "eventDescription": "Explore technical workshops, coding competitions, college fests, hackathons, seminars, project exhibitions, cultural programs, and sports activities.",
    "eventCategories": [
      "Technical Events",
      "Academic and Project Exhibitions",
      "Cultural and Creative Events"
    ],
    "skills": [
      "Python Programming",
      "HTML & CSS",
      "JavaScript and DOM Manipulation",
      "NumPy Basics"
    ],
    "githubUrl": "https://github.com/Kavyajain-22",
    "linkedinUrl": "https://www.linkedin.com/in/kavya-jain-710224447/"
  };

  function getConfigValue(path) {
    return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), SITE_CONFIG);
  }

  function isBlank(val) {
    return val === undefined || val === null || String(val).trim() === "";
  }

  function applySiteConfig(doc) {
    const root = doc || (typeof document !== "undefined" ? document : null);
    if (!root) return;

    // Remove optional fields completely when null or empty.
    root.querySelectorAll("[data-cfg-field]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-field"));
      if (isBlank(val)) el.remove();
    });

    root.querySelectorAll("[data-cfg]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg"));
      if (!isBlank(val)) el.textContent = String(val);
    });

    root.querySelectorAll("[data-cfg-src]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-src"));
      if (!isBlank(val)) el.setAttribute("src", String(val));
    });

    root.querySelectorAll("[data-cfg-alt]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-alt"));
      if (!isBlank(val)) el.setAttribute("alt", String(val));
    });

    root.querySelectorAll("[data-cfg-href]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-href"));
      if (!isBlank(val) && /^https?:\/\//i.test(String(val))) {
        el.setAttribute("href", String(val));
      } else {
        el.removeAttribute("href");
      }
    });
  }

  global.SITE_CONFIG = SITE_CONFIG;
  global.applySiteConfig = applySiteConfig;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => applySiteConfig(document));
    } else {
      applySiteConfig(document);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SITE_CONFIG, getConfigValue, applySiteConfig };
  }
})(typeof window !== "undefined" ? window : globalThis);
