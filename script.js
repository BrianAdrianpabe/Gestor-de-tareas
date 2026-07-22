const inputBox = document.getElementById('input-box')
const listContainer = document.getElementById('list-container')

function addTask() {
    const task = inputBox.value;
    const li = document.createElement('li');
    li.textContent = task;
    listContainer.appendChild(li);

    inputBox.value = '';

    let span = document.createElement('span');
    span.textContent = '\u00d7';
    li.appendChild(span);

    span.classList.add('delete-btn');
}

listContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    } else if (e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
    }
});
