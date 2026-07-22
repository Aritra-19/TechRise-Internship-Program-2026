// main.js

import { Note } from "./notes.js";

const STORAGE_KEY = "day4-notes-app";

const form = document.querySelector("#note-form");
const titleInput = document.querySelector("#note-title");
const contentInput = document.querySelector("#note-content");
const notesList = document.querySelector("#notes-list");
const emptyState = document.querySelector("#empty-state");
const noteCount = document.querySelector("#note-count");

// In-memory array of Note instances — the "source of truth" while the page is open
let notes = [];

/**
 * Load notes from localStorage.
 * Wrapped in try/catch so a corrupted or manually-edited save
 * never crashes the page (Error Handling).
 */
function loadNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      notes = [];
      return;
    }

    const parsed = JSON.parse(saved);

    // Rebuild real Note instances (with their methods) from the plain
    // objects that come back out of JSON.parse
    notes = parsed.map((raw) => {
      const note = new Note(raw.title, raw.content);
      note.id = raw.id;
      note.createdAt = raw.createdAt;
      return note;
    });
  } catch (error) {
    console.log("Could not load saved notes, starting fresh:", error.message);
    notes = [];
  }
}

/**
 * Save the current notes array to localStorage.
 * Always JSON.stringify() first — localStorage only stores strings.
 */
function saveNotes() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.log("Could not save notes:", error.message);
    alert("Sorry, your note couldn't be saved. Storage may be full.");
  }
}

/**
 * Render every note in the array to the page using .map(),
 * the same pattern used for the skills list in the profile card project.
 */
function renderNotes() {
  emptyState.hidden = notes.length !== 0;
  noteCount.textContent = notes.length;

  notesList.innerHTML = notes
    .slice()
    .reverse() // newest first
    .map(
      (note) => `
      <li class="note-card" data-id="${note.id}">
        <div class="note-card-header">
          <h3>${escapeHtml(note.title)}</h3>
          <button class="delete-btn" data-id="${note.id}" aria-label="Delete note">&times;</button>
        </div>
        <p class="note-content">${escapeHtml(note.content)}</p>
        <time class="note-time">${note.getFormattedDate()}</time>
      </li>
    `
    )
    .join("");
}

// Small helper to avoid raw HTML injection from note text
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Handle new note submissions
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    return;
  }

  const note = new Note(title, content);
  notes.push(note);

  saveNotes();
  renderNotes();

  form.reset();
  titleInput.focus();
});

// Handle deletes (event delegation — one listener for all delete buttons)
notesList.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;

  const id = event.target.dataset.id;
  notes = notes.filter((note) => note.id !== id);

  saveNotes();
  renderNotes();
});

// On page load: read from localStorage and render whatever was saved
loadNotes();
renderNotes();
