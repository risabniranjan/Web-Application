const highlightButton = document.getElementById('highlight-btn');
const tasklist = document.getElementById('task-list');
highlightButton.addEventListener('click', function() {
    tasklist.classList.toggle('highlight');
})

const addTaskButton = document.getElementById('add-task');
const taskInput = document.getElementById('task-input');
const countText = document.getElementById('count');
let count = 3;
addTaskButton.addEventListener('click', function() {
    const newTask = taskInput.value;
    if (newTask !== "") {
        const taskItem = document.createElement('li');
        taskItem.textContent = newTask;
        tasklist.appendChild(taskItem);
        taskInput.value = "";
    
        count = count+1;
        countText.textContent = count;
    }
});
