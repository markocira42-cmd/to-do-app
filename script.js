// Variables

const textInput = document.querySelector('#text-input');

const addBtn = document.querySelector('#add-btn');

const taskList = document.querySelector('#task-list');

const clearAllBtn = document.querySelector(
  '#clear-all-btn'
);

const addingForm = document.querySelector('.adding-form');

let tasksArray = [];

if (localStorage.myTasks) {
  tasksArray = JSON.parse(localStorage.myTasks);
} else {
  tasksArray = [];
}

// Functions

const hideElement = (element) => {
  element.classList.add('hide');
};

const showElement = (element) => {
  element.classList.remove('hide');
};

const clearField = (inputField) => {
  inputField.value = '';
};

const createTask = () => {
  return {
    id: crypto.randomUUID(),
    text: textInput.value.trim(),
    completed: false,
  };
};

const appendMessage = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  p.classList.add('message');
  taskList.appendChild(p);
};

const renderTasks = (array) => {
  taskList.replaceChildren();

  array.forEach((task) => {
    const li = document.createElement('li');
    const div = document.createElement('div');
    const button = document.createElement('button');
    const input = document.createElement('input');
    const span = document.createElement('span');
    const svg = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    const path = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'path'
    );

    taskList.appendChild(li);

    li.appendChild(div);
    li.appendChild(button);

    div.classList.add('task');
    div.appendChild(input);
    div.appendChild(span);

    input.type = 'checkbox';
    input.classList.add('checkbox');

    span.classList.add('text');
    span.textContent = task.text;

    if (task.completed === true) {
      input.checked = true;
      span.classList.add('checked');
    } else {
      input.checked = false;
      span.classList.remove('checked');
    }

    input.addEventListener('change', (e) => {
      if (e.target.checked === true) {
        task.completed = true;
        span.classList.add('checked');
      } else {
        task.completed = false;
        span.classList.remove('checked');
      }

      renderTasks(tasksArray);
    });

    button.classList.add('delete-btn');
    button.appendChild(svg);

    button.addEventListener('click', (e) => {
      e.stopPropagation();

      tasksArray = tasksArray.filter((remainingTasks) => {
        return remainingTasks.id !== task.id;
      });

      renderTasks(tasksArray);
    });

    svg.setAttribute('viewBox', '0 0 640 640');

    svg.appendChild(path);

    path.setAttribute('fill', 'currentColor');
    path.setAttribute(
      'd',
      'M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z'
    );
  });

  if (array.length === 0) {
    hideElement(clearAllBtn);
    appendMessage('No tasks yet');
  } else {
    showElement(clearAllBtn);
  }

  saveTasks(tasksArray);
};

const saveTasks = (array) => {
  localStorage.setItem('myTasks', JSON.stringify(array));
};

// Event Listeners

addingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  tasksArray.push(createTask());

  renderTasks(tasksArray);

  clearField(textInput);
});

clearAllBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  const warning = confirm(
    'Are you sure you want to Delete all tasks?'
  );

  if (warning === true) {
    tasksArray.length = 0;
    renderTasks(tasksArray);
  }
});

// Initial Load

renderTasks(tasksArray);
