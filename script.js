const form = document.getElementById('noteForm');
const input = document.getElementById('noteInput');
const noteList = document.getElementById('noteList');

let notes = [];

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const noteText = input.value;
    notes.push(noteText);

    renderNotes();
    input.value = '';
});

function renderNotes() {
    noteList.innerHTML = '';

    notes.forEach(note => {
        const p = document.createElement('p');
        p.textContent = note;
        noteList.appendChild(p);
    });
}