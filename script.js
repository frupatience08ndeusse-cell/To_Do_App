document.addEventListener('DOMContentLoaded', () => {

    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    const todosContainer = document.querySelector('.todos-container');
    const progressBar = document.getElementById('progress');
    const progressNumbers = document.getElementById('numbers');

    // Show or hide empty image
    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
        todosContainer.style.width = taskList.children.length > 0 ? '100%' : '50%';
    };

    // Update progress bar
    const updateProgress = (checkCompletion = true) => {

        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll('.checkbox:checked').length;

        progressBar.style.width = totalTasks 
            ? `${(completedTasks / totalTasks) * 100}%`
            : `0%`;

        progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;

        if (checkCompletion && totalTasks > 0 && completedTasks === totalTasks) {
         launchConfetti();
        }
    };

    // Save tasks to localStorage
    const saveTaskToLocalStorage = () => {

        const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('.checkbox').checked
        }));

        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Load tasks from localStorage
    const loadTaskFromLocalStorage = () => {

        const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

        savedTasks.forEach(({ text, completed }) => {
            addTask(text, completed, false);
        });

        toggleEmptyState();
        updateProgress();
    };

    // Add new task
    const addTask = (text, completed = false, checkCompletion = true) => {

        const taskText = text || taskInput.value.trim();

        if (!taskText) return;

        const li = document.createElement('li');

        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''} />
            <span>${taskText}</span>
            <div class="task-buttons">
                <button class="edit-btn">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="delete-btn">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        const checkbox = li.querySelector('.checkbox');
        const editBtn = li.querySelector('.edit-btn');

        if (completed) {
            li.classList.add('completed');
            editBtn.disabled = true;
            editBtn.style.opacity = '0.5';
            editBtn.style.pointerEvents = 'none';
        }

        // Checkbox event
        checkbox.addEventListener('change', () => {

            const isChecked = checkbox.checked;

            li.classList.toggle('completed', isChecked);

            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? '0.5' : '1';
            editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';

            updateProgress();
            saveTaskToLocalStorage();
        });

        // Edit task
        editBtn.addEventListener('click', () => {

            if (!checkbox.checked) {

                taskInput.value = li.querySelector('span').textContent;

                li.remove();

                toggleEmptyState();
                updateProgress(false);
                saveTaskToLocalStorage();
            }
        });

        // Delete task
        li.querySelector('.delete-btn').addEventListener('click', () => {

            li.remove();

            toggleEmptyState();
            updateProgress();
            saveTaskToLocalStorage();
        });

        taskList.appendChild(li);

        taskInput.value = '';

        toggleEmptyState();
        updateProgress(checkCompletion);
        saveTaskToLocalStorage();
    };

    // Add task button
    addTaskBtn.addEventListener('click', () => addTask());

    // Enter key
    taskInput.addEventListener('keypress', (e) => {

        if (e.key === 'Enter') {

            e.preventDefault();
            addTask();
        }
    });

    // Load saved tasks
    loadTaskFromLocalStorage();
});

// Confetti animation placeholder
const launchConfetti = () => {

    confetti({
        particleCount: 150,
        spread: 100,
        origin: {y: 0.6}
    });

};