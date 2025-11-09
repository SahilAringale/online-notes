document.addEventListener("DOMContentLoaded", () => {
  const notesContainer = document.getElementById("notes-container");
  const addNoteButton = document.getElementById("add-note");

  // Load saved notes on page load
  loadNotes();

  // Add a new note
  addNoteButton.addEventListener("click", () => {
    addNote();
    saveNotes();
  });

  // Add a new note element
  function addNote(content = "") {
    const noteElement = document.createElement("div");
    noteElement.className = "note";

    noteElement.innerHTML = `
      <textarea ${content ? "disabled" : ""}>${content}</textarea>
      <div class="actions">
        <button class="save" ${content ? "style='display:none;'" : ""}>save</button>
        <button class="edit" ${content ? "" : "style='display:none;'"}>Edit</button>
        <button class="share">Share</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // Save note
    noteElement.querySelector(".save").addEventListener("click", () => {
      const textarea = noteElement.querySelector("textarea");
      textarea.disabled = true;
      toggleButtons(noteElement, "save");
      saveNotes();
    });

    // Edit note
    noteElement.querySelector(".edit").addEventListener("click", () => {
      const textarea = noteElement.querySelector("textarea");
      textarea.disabled = false;
      textarea.focus();
      toggleButtons(noteElement, "edit");
    });

    // Delete note
    noteElement.querySelector(".delete").addEventListener("click", () => {
      notesContainer.removeChild(noteElement);
      saveNotes();
    });

    // Share note
    noteElement.querySelector(".share").addEventListener("click", () => {
      const noteText = noteElement.querySelector("textarea").value;
      if (noteText.trim()) {
        const encodedText = encodeURIComponent(noteText);
        const shareLink = `${window.location.href}?note=${encodedText}`;
        navigator.clipboard.writeText(shareLink).then(() => {
          alert("Note link copied to clipboard!");
        });
      } else {
        alert("Cannot share an empty note!");
      }
    });

    notesContainer.appendChild(noteElement);
  }

  // Toggle Save and Edit buttons
  function toggleButtons(noteElement, action) {
    const saveButton = noteElement.querySelector(".save");
    const editButton = noteElement.querySelector(".edit");
    if (action === "save") {
      saveButton.style.display = "none";
      editButton.style.display = "inline-block";
    } else if (action === "edit") {
      saveButton.style.display = "inline-block";
      editButton.style.display = "none";
    }
  }

  // Save notes to localStorage
  function saveNotes() {
    const notes = [];
    document.querySelectorAll(".note textarea").forEach((textarea) => {
      notes.push(textarea.value);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
  }

  // Load notes from localStorage
  function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    savedNotes.forEach((noteContent) => addNote(noteContent));
  }

  // Load shared note if present in URL
  const urlParams = new URLSearchParams(window.location.search);
  const sharedNote = urlParams.get("note");
  if (sharedNote) {
    addNote(decodeURIComponent(sharedNote));
    saveNotes();
  }
});