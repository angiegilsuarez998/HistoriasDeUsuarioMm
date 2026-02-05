// ========================================
// Dynamic DOM Management with Local Storage
// File: app.js
// ========================================

// Select elements using different DOM methods
const noteInput = document.getElementById("noteInput");
const addButton = document.querySelector("#addBtn");
const notesList = document.getElementById("listaNotas");

// Log elements to confirm they exist
console.log("Input:", noteInput);
console.log("Button:", addButton);
console.log("List:", notesList);

// This array stores all notes in memory
let notes = [];

// Load notes from Local Storage when the page starts
const storedNotes = localStorage.getItem("notas");

if (storedNotes) {
    notes = JSON.parse(storedNotes);
    console.log("Notes loaded from storage:", notes.length);

    // Render each saved note
    notes.forEach(note => renderNote(note));
}

// Add a new note when the button is clicked
addButton.addEventListener("click", function () {

    const text = noteInput.value.trim();

    // Validate that the input is not empty
    if (text === "") {
        console.log("Empty note was not added");
        return;
    }

    // Add the note to memory
    notes.push(text);

    // Save updated array to Local Storage
    localStorage.setItem("notas", JSON.stringify(notes));
    console.log("Note added:", text);

    // Render the new note in the DOM
    renderNote(text);

    // Clear input and focus again
    noteInput.value = "";
    noteInput.focus();
});

// This function creates and inserts a note into the list
function renderNote(text) {

    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    li.appendChild(deleteBtn);
    notesList.appendChild(li);

    // Remove the note when the delete button is clicked
    deleteBtn.addEventListener("click", function () {

        notesList.removeChild(li);

        // Remove the note from the array
        notes = notes.filter(note => note !== text);

        // Update Local Storage
        localStorage.setItem("notas", JSON.stringify(notes));

        console.log("Note removed:", text);
    });
}
