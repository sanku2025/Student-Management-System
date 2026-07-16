// ==========================================================
//  Student Management System - Pure JavaScript
//  Features: Add, Edit, Delete, Search, Validation, Live count
// ==========================================================

// This array holds all student records in memory.
// Each student is an object: { id, name, roll, branch, email, cgpa }
let students = [];

// Tracks which student is currently being edited (null = adding new)
let editingId = null;

// ---------- Grab elements from the page (DOM references) ----------
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const branchInput = document.getElementById("branch");
const emailInput = document.getElementById("email");
const cgpaInput = document.getElementById("cgpa");

const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const studentCount = document.getElementById("studentCount");
const emptyState = document.getElementById("emptyState");
const errorMsg = document.getElementById("errorMsg");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

// ---------- Utility: create a simple unique id ----------
function generateId() {
  return Date.now().toString();
}

// ---------- Utility: decide CGPA colour class ----------
function getCgpaClass(cgpa) {
  if (cgpa >= 8) return "cgpa-high";
  if (cgpa >= 6.5) return "cgpa-mid";
  return "cgpa-low";
}

// ---------- Validation ----------
// Returns an error string, or "" if everything is valid.
function validateStudent(name, roll, email, cgpa) {
  if (!name || !roll || !email || cgpa === "") {
    return "Please fill in all required fields.";
  }
  // Basic email pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return "Please enter a valid email address.";
  }
  const cgpaNum = parseFloat(cgpa);
  if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
    return "CGPA must be a number between 0 and 10.";
  }
  // Prevent duplicate roll numbers (except the one being edited)
  const duplicate = students.find(
    (s) => s.roll.toLowerCase() === roll.toLowerCase() && s.id !== editingId
  );
  if (duplicate) {
    return "A student with this roll number already exists.";
  }
  return "";
}

// ---------- Render the table ----------
// Takes a list of students and paints them into the table.
function renderTable(list) {
  tableBody.innerHTML = ""; // clear old rows

  if (list.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  list.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${student.name}</td>
      <td>${student.roll}</td>
      <td>${student.branch}</td>
      <td class="email-cell">${student.email}</td>
      <td><span class="cgpa-pill ${getCgpaClass(student.cgpa)}">${student.cgpa}</span></td>
      <td>
        <button class="btn btn-edit" onclick="startEdit('${student.id}')">Edit</button>
        <button class="btn btn-delete" onclick="deleteStudent('${student.id}')">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  studentCount.textContent = students.length;
}

// ---------- Add or Update a student (form submit) ----------
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  const name = nameInput.value.trim();
  const roll = rollInput.value.trim();
  const branch = branchInput.value;
  const email = emailInput.value.trim();
  const cgpa = cgpaInput.value.trim();

  // Validate first
  const error = validateStudent(name, roll, email, cgpa);
  if (error) {
    errorMsg.textContent = error;
    return;
  }
  errorMsg.textContent = "";

  if (editingId === null) {
    // ---- ADD MODE ----
    const newStudent = {
      id: generateId(),
      name,
      roll,
      branch,
      email,
      cgpa: parseFloat(cgpa).toFixed(2),
    };
    students.push(newStudent);
  } else {
    // ---- EDIT MODE ----
    const student = students.find((s) => s.id === editingId);
    if (student) {
      student.name = name;
      student.roll = roll;
      student.branch = branch;
      student.email = email;
      student.cgpa = parseFloat(cgpa).toFixed(2);
    }
    exitEditMode();
  }

  form.reset();
  renderTable(students);
});

// ---------- Start editing a student ----------
function startEdit(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  // Fill the form with existing values
  nameInput.value = student.name;
  rollInput.value = student.roll;
  branchInput.value = student.branch;
  emailInput.value = student.email;
  cgpaInput.value = student.cgpa;

  editingId = id;
  formTitle.textContent = "Edit Student";
  submitBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-block";
  errorMsg.textContent = "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Cancel edit ----------
cancelBtn.addEventListener("click", function () {
  exitEditMode();
  form.reset();
});

function exitEditMode() {
  editingId = null;
  formTitle.textContent = "Add New Student";
  submitBtn.textContent = "Add Student";
  cancelBtn.style.display = "none";
  errorMsg.textContent = "";
}

// ---------- Delete a student ----------
function deleteStudent(id) {
  const student = students.find((s) => s.id === id);
  const confirmDelete = confirm(`Delete record for ${student.name}?`);
  if (!confirmDelete) return;

  // Keep everyone whose id is NOT the one we're deleting
  students = students.filter((s) => s.id !== id);

  // If we were editing this student, reset the form
  if (editingId === id) {
    exitEditMode();
    form.reset();
  }
  renderTable(students);
}

// ---------- Search / Filter ----------
searchInput.addEventListener("input", function () {
  const query = searchInput.value.toLowerCase().trim();

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query) ||
    s.roll.toLowerCase().includes(query) ||
    s.branch.toLowerCase().includes(query)
  );

  renderTable(filtered);
});

// ---------- Seed a few sample rows so the page isn't empty ----------
function loadSampleData() {
  students = [
    { id: generateId() + "1", name: "Aarav Sharma", roll: "23CS045", branch: "CSE", email: "aarav@gmail.com", cgpa: "8.75" },
    { id: generateId() + "2", name: "Priya Reddy", roll: "23AI012", branch: "AIML", email: "priya@gmail.com", cgpa: "9.10" },
    { id: generateId() + "3", name: "Rohan Verma", roll: "23DS078", branch: "DS", email: "rohan@gmail.com", cgpa: "7.20" },
  ];
  renderTable(students);
}

// Initial render when the page loads
loadSampleData();
