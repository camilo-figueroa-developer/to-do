const app = document.querySelector('.app');
const input = document.getElementById('input');
const addTaskBtn = document.getElementById('add-task-btn');
let taskList = document.querySelector('.task-list');

input.addEventListener('input', function () {
  this.style.height = 'auto';
  this.style.height = this.scrollHeight + 'px';
});

addTaskBtn.addEventListener('click', () => {
  const idGenerator = `task-${Date.now()}`;
  const inputText = input.value.trim();

  if (inputText !== '') {
    if (!taskList) {
      taskList = document.createElement('div');
      taskList.className = 'task-list';
      app.appendChild(taskList);
    }

    const task = document.createElement('div');
    const taskText = document.createElement('span');
    const taskBtnsContainer = document.createElement('div');
    const editTaskBtn = document.createElement('button');
    const deleteTaskBtn = document.createElement('button');

    task.id = idGenerator;
    editTaskBtn.dataset.taskId = idGenerator;
    deleteTaskBtn.dataset.taskId = idGenerator;

    task.className = 'task';
    taskText.className = 'task-text';
    taskBtnsContainer.className = 'task-btns-container';
    editTaskBtn.className = 'edit-task-btn';
    deleteTaskBtn.className = 'delete-task-btn';

    taskText.textContent = inputText;
    editTaskBtn.textContent = 'Edit';
    deleteTaskBtn.textContent = 'Delete';

    taskBtnsContainer.appendChild(editTaskBtn);
    taskBtnsContainer.appendChild(deleteTaskBtn);
    task.appendChild(taskText);
    task.appendChild(taskBtnsContainer);
    taskList.prepend(task);

    input.value = '';
    input.style.height = 'auto';

    editTaskBtn.addEventListener('click', () => {
      const editTaskModal = document.createElement('div');
      const editingTaskInput = document.createElement('textarea');
      const editingTaskInputBtnsContainer = document.createElement('div');
      const updateTaskBtn = document.createElement('button');
      const cancelUpdateTaskBtn = document.createElement('button');

      editTaskModal.className = 'edit-task-modal';
      editingTaskInput.className = 'editing-task-input';
      editingTaskInputBtnsContainer.className = 'editing-task-input-btns-container';
      updateTaskBtn.className = 'update-task-btn';
      cancelUpdateTaskBtn.className = 'cancel-update-task-btn';

      updateTaskBtn.textContent = 'Update';
      cancelUpdateTaskBtn.textContent = 'Cancel';

      editingTaskInput.rows = '1';
      editingTaskInput.value = taskList.querySelector(`#${editTaskBtn.dataset.taskId} .task-text`).textContent;
      editingTaskInput.contentEditable = true;

      editingTaskInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
      });

      editingTaskInputBtnsContainer.appendChild(updateTaskBtn);
      editingTaskInputBtnsContainer.appendChild(cancelUpdateTaskBtn);
      editTaskModal.appendChild(editingTaskInput);
      editTaskModal.appendChild(editingTaskInputBtnsContainer);
      document.body.prepend(editTaskModal);

      setTimeout(() => {
        editingTaskInput.style.height = 'auto';
        editingTaskInput.style.height = editingTaskInput.scrollHeight + 'px';
      }, 0);

      updateTaskBtn.addEventListener('click', () => {
        taskList.querySelector(`#${editTaskBtn.dataset.taskId} .task-text`).textContent = editingTaskInput.value;

        document.body.removeChild(editTaskModal);
      });

      cancelUpdateTaskBtn.addEventListener('click', () => {
        document.body.removeChild(editTaskModal);
      });
    });

    deleteTaskBtn.addEventListener('click', () => {
      taskList.removeChild(taskItem);

      if (taskList.children.length === 0) {
        app.removeChild(taskList);
        taskList = null;
      }
    });

    deleteTaskBtn.addEventListener('click', () => {
      taskList.removeChild(taskList.querySelector(`#${deleteTaskBtn.dataset.taskId}`));

      if (taskList.children.length === 0) {
        app.removeChild(taskList);
        taskList = null;
      }
    });
  }
});