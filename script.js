const form = document.getElementById('taskForm'); 
const container = document.getElementById('tasksContainer'); 
 
// Завантаження при старті 
document.addEventListener('DOMContentLoaded', () => { 
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]'); 
    tasks.forEach(createTaskElement); 
}); 
 
form.addEventListener('submit', (e) => { 
    e.preventDefault(); 
    const title = document.getElementById('title').value; 
    const category = document.getElementById('category').value; 
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); 
    const task = { title, category, time, id: Date.now() }; 
 
    createTaskElement(task); 
    saveTask(task); 
    form.reset(); 
}); 
 
function createTaskElement(task) { 
    const card = document.createElement('div'); 
    card.className = 'task-card'; 
    card.innerHTML =  
        <h3>${task.title}</h3> 
        <p>Категорія: ${task.category}</p> 
        <small>Створено: ${task.time}</small> 
        <button onclick="deleteTask(${task.id}, this)">Видалити</button> 
    ; 
    container.appendChild(card); 
} 
 
function saveTask(task) { 
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]'); 
    tasks.push(task); 
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
} 
 
function deleteTask(id, btn) { 
    btn.parentElement.remove(); 
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]'); 
    tasks = tasks.filter(t => t.id !== id); 
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
}