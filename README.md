# Vanilla JS To-Do App

A fully functional, data-persistent To-Do application built from scratch using HTML, CSS, and Vanilla JavaScript. This project was built as a capstone to master CRUD operations, state management, and the Document Object Model (DOM).

## 🚀 Live Demo
[View the live app here] https://markocira42-cmd.github.io/to-do-app/

## ✨ Key Features
- **Full CRUD Functionality:** Add, read, update (toggle completion), and delete tasks.
- **Data Persistence:** Tasks are saved to `localStorage` using `JSON.stringify()` and `JSON.parse()`, meaning data survives page reloads and browser restarts.
- **Dynamic DOM Generation:** The entire task list is rendered dynamically using `document.createElement()` and `document.createNS()` for SVG icons.
- **Clear All Safety:** Includes a "Clear All" button that triggers a native browser `confirm()` modal to prevent accidental data loss.
- **Empty State Handling:** Displays a "No tasks yet" message and hides the "Clear All" button when the list is empty.
- **Unique IDs:** Utilizes `crypto.randomUUID()` to generate guaranteed unique IDs for every task.

## 🛠️ Tech Stack
- **HTML5:** Semantic structure and accessible form elements.
- **CSS3:** Mobile-first design, CSS variables, Flexbox, and custom checkbox styling.
- **Vanilla JavaScript (ES6+):** Event Delegation, Array methods (`filter`, `forEach`), LocalStorage API, and dynamic SVG manipulation.

## 🧠 Architecture & Best Practices
- **Separation of Concerns:** Data manipulation, UI rendering, and `localStorage` saving are handled by separate, single-purpose functions.
- **Defensive Programming:** Includes event delegation (`e.stopPropagation()`) to prevent unwanted event bubbling.
- **SVG Optimization:** Replaced external icon libraries with lightweight, inline SVG paths to keep the repository fast and clean.

## 📸 Screenshots

### Desktop View
![Desktop View](./screenshots/desktop.png)

### Mobile View
![Mobile View](./screenshots/mobile.png)