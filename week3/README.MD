# Dynamic DOM Notes App

This mini application allows the user to add and delete notes from the page and store them using Local Storage so they remain after reloading.

---

## Project Structure


---

## Features

- Add notes to the list
- Delete notes from the list
- Save notes in Local Storage
- Restore notes when the page reloads
- Update the DOM dynamically

---

## How It Works

1. The user writes a note and clicks "Add".
2. The app validates that the input is not empty.
3. A new `<li>` is created and added using `appendChild()`.
4. Each note has a "Delete" button.
5. When deleting, the `<li>` is removed using `removeChild()`.
6. The notes array is updated and saved in Local Storage.
7. On page load, stored notes are restored and rendered.

---

## Technologies Used

- HTML
- JavaScript
- DOM API
- Local Storage

---

## Acceptance Criteria Met

- Uses `appendChild()` and `removeChild()`
- Uses `getElementById()` and `querySelector()`
- Modifies content with `textContent`
- Notes persist after reload
- Console logs show all actions
- Code uses `let` and `const` and is fully commented

---

## How to Run

Open `manipulacion_dom.html` in your browser and start adding notes.

