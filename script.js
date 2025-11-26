const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskTime = document.getElementById('taskTime');
const taskList = document.getElementById('taskList');
let tasks = [];

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim(); 
    const reminderTime = taskTime.value ? new Date(taskTime.value).getTime() : null;


    if (taskText) {
        const newTask = { text: taskText, completed: false, reminderTime };
        tasks.push(newTask);
        taskInput.value = '';
        taskTime.value = '';
        displayTasks();
    }
});


function displayTasks(filter = 'all') {
    taskList.innerHTML = '';
    let filteredTasks = tasks;

    
    if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.className = task.completed ? 'completed' : '';

        taskItem.innerHTML = `
            <span>${task.text}</span>
            <input type="checkbox" onclick="toggleTask(${index})" ${task.completed ? 'checked' : ''}>
            <button onclick="removeTask(${index})">Delete</button>
            ${task.reminderTime ? `<small>Reminder set for: ${new Date(task.reminderTime).toLocaleString()}</small>` : ''}
        `;

        taskList.appendChild(taskItem);
    });
}


function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function removeTask(index) {
    const taskItem = taskList.children[index];
    taskItem.style.animation = 'slideOut 0.5s forwards';
    setTimeout(() => {
        tasks.splice(index, 1);
        displayTasks();
    }, 500);
}

function filterTasks(filter) {
    displayTasks(filter);
}

setInterval(() => {
    const now = Date.now();
    tasks.forEach((task, index) => {
        if (task.reminderTime && !task.completed && task.reminderTime <= now) {
            alert(`Reminder: ${task.text}`);
            task.reminderTime = null; 
            toggleTask(index);
        }
    });
}, 1000); 
