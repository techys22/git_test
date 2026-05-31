// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearBtn = document.getElementById('clear-completed');
const emptyState = document.getElementById('empty-state');

// Show current date
document.getElementById('current-date').textContent = 
    new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric',
        month: 'long', day: 'numeric'
    });

// Add task
function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        taskInput.style.borderColor = '#e74c3c';
        setTimeout(() => taskInput.style.borderColor = '#e0e0e0', 1000);
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    taskInput.value = '';
    taskInput.focus();
    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Toggle complete
function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? {...task, completed: !task.completed} : task
    );
    saveTasks();
    renderTasks();
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Get filtered tasks
function getFilteredTasks() {
    switch(currentFilter) {
        case 'active': return tasks.filter(t => !t.completed);
        case 'completed': return tasks.filter(t => t.completed);
        default: return tasks;
    }
}

// Render tasks
function renderTasks() {
    const filtered = getFilteredTasks();

    if (filtered.length === 0) {
        taskList.innerHTML = '';
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        taskList.innerHTML = filtered.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="task-checkbox"
                    ${task.completed ? 'checked' : ''}
                    onchange="toggleComplete(${task.id})">
                <span class="task-text">${task.text}</span>
                <button class="delete-btn" 
                    onclick="deleteTask(${task.id})">🗑️</button>
            </li>
        `).join('');
    }

    const activeCount = tasks.filter(t => !t.completed).length;
    taskCount.textContent = 
        `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
}

// Event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

clearBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
});

// Initialize
renderTasks();