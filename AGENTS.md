# AGENTS.md — Engineering Rules & Acceptance Criteria

## 1. Project Scope
Build a personal portfolio website for Saparali Nurkhat (Bachelor's student in Information Systems at KBTU, SITE) for deployment on InfinityFree static hosting via HTTPS.
- Design reference: minimalist, single-column, typography-focused layout inspired by mihaileric.com.
- Tech stack: Semantic HTML5, Vanilla CSS3, Vanilla JavaScript (zero external frameworks, CDNs, or build tools).

## 2. Hard Constraints & Privacy Rules
- Languages: Complete support for Kazakh (`kk`), Russian (`ru`), and English (`en`) across all visible text, navigation, page `<title>`, `<meta name="description">`, image `alt` text, and form validation errors.
- Encoding: UTF-8 (`<meta charset="UTF-8">`) and dynamic `<html lang="...">` attribute updates.
- Privacy: NEVER include student ID, phone number, home address, grades, scanned documents, or confidential details from the AVC Group internship (covered by ГПХ/NDA).
- Security: No login or authentication forms. Contact form must validate inputs client-side and open `mailto:nurkhatsaparali@gmail.com` without storing data on any server.

## 3. Verified Personal Content (Use Strictly These Facts)
- Name & Role: Saparali Nurkhat — Bachelor's student in Information Systems at KBTU (SITE), IT Department Intern.
- Photo: `assets/profile.jpg`.
- Education:
  1. Kazakh-British Technical University (KBTU), School of Information Technology and Engineering (SITE), Major: Information Systems.
  2. Secondary general school in Atyrau, and a private UNT (ENT) preparatory school in 11th grade.
- Completed Subjects (KBTU):
  1. CSCI2106 — Object-Oriented Programming and Design
  2. INFT2205 — Web Development
  3. CSCI2104 — Databases
  4. CSCI2105 — Algorithms and Data Structures
- Academic Projects:
  1. Student Internship & Pet-Project Finder (Web Development): Web platform for creating developer profiles, filtering internships/pet-projects by language and stack, and forming teams (`https://github.com/lashbayev/Web-project`).
  2. Research-Oriented University System (OOP & Design): Console Java system with role-based access, course registration, grading, h-index calculation, research publications, design patterns, and serialization (`https://github.com/kunesbaykazyna/universitySystem-project`).
- Experience, Volunteering & Hobbies:
  - IT Department Intern at AVC Group (general role mention only, no confidential project details).
  - Volunteer at ATP 250 tennis tournament and Almaty Marathon.
  - Hobby: Video games.
- Future Plans: Applying for a Master's degree, taking electives in Machine Learning and Deep Learning, and navigating software career paths in the AI era.
- Contact: `nurkhatsaparali@gmail.com` + short static Privacy Statement.

## 4. Repository & Code Conventions
- Root files: `index.html`, `styles.css`, `app.js`, `assets/profile.jpg`, `README.md`, `AGENTS.md`, `diagram_sequence.mmd`, `diagram_component.mmd`, `LICENSE`.
- Keep all translations in a clean dictionary inside `app.js`.
- Zero placeholder text ("Lorem ipsum"), zero unused CSS/JS, verified Kazakh and Cyrillic rendering.

## 5. Acceptance Criteria
- `AC-01`: Language switcher (`KZ | RU | EN`) updates all UI strings, metadata, `alt` text, and validation messages consistently.
- `AC-02`: Responsive layout at 360px (mobile) and 1280px+ (desktop) with no horizontal overflow.
- `AC-03`: All required content blocks are present and accurate across all three languages.
- `AC-04`: Contact form validates empty/invalid fields in the active language and launches `mailto:` when valid.
- `AC-05`: Clean semantic HTML5/CSS3, accessible landmarks, valid links, and loaded portrait image.