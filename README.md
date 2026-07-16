# Student Management System

A clean, responsive web application to manage student records — built with **pure HTML, CSS, and JavaScript** (no frameworks, no libraries). It demonstrates core front-end concepts: DOM manipulation, event handling, form validation, and CRUD operations.

## Features

- **Add students** with name, roll number, branch, email, and CGPA
- **Edit** any existing student record inline
- **Delete** records with a confirmation prompt
- **Live search** — filter students by name, roll number, or branch as you type
- **Form validation** — checks required fields, valid email format, CGPA range (0–10), and prevents duplicate roll numbers
- **Live student count** that updates automatically
- **Colour-coded CGPA** pills (green / amber / red) for quick visual scanning
- **Responsive design** — works on desktop and mobile

## Tech Stack

- **HTML5** — structure
- **CSS3** — styling, flexbox, grid, responsive media queries
- **Vanilla JavaScript (ES6)** — all logic, DOM manipulation, and state management

No frameworks or external dependencies — everything runs in the browser.

## How It Works

The application keeps all student records in a JavaScript array in memory. Each student is stored as an object with a unique ID. When you add, edit, delete, or search, the array is updated and the table is re-rendered from that data — a simple version of the "state drives the UI" idea that frameworks like React formalize.

### Core concepts demonstrated

| Concept | Where it's used |
|---|---|
| DOM manipulation | Building table rows dynamically with `createElement` / `innerHTML` |
| Event handling | Form submit, search input, edit/delete button clicks |
| Form validation | `validateStudent()` function with email regex and range checks |
| CRUD operations | Add (`push`), Read (`renderTable`), Update (`find` + edit), Delete (`filter`) |
| Array methods | `filter`, `find`, `forEach` for managing records |
| State management | Single `students` array as the source of truth |

## How to Run

1. Download or clone this repository
2. Open `index.html` in any web browser

That's it — no installation or build step needed.

```bash
git clone https://github.com/sanku2025/student-management-system.git
cd student-management-system
# open index.html in your browser
```

## Project Structure

```
student-management-system/
├── index.html      # Page structure
├── style.css       # All styling and responsive design
├── script.js       # Application logic (CRUD, search, validation)
└── README.md       # This file
```

## Possible Future Improvements

- Persist data using `localStorage` so records survive page refresh
- Connect to a backend (Node.js + Express + database) for permanent storage
- Add sorting by column (name, CGPA, etc.)
- Add pagination for large datasets
- Export records to CSV or PDF

## Author

**Goli Sankarshana** — B.Tech CSE, GRIET
GitHub: [sanku2025](https://github.com/sanku2025)
