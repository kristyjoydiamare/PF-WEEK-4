let tasks = [];
const $ = s => document.querySelector(s);

const render = () => {
  const list = $('#taskList');
  list.innerHTML = tasks.map((t, i) => 
    `<li class="${t.completed ? 'completed' : ''}" data-i="${i}">
       <span>${t.text}</span>
       <button class="del">Del</button>
     </li>`
  ).join('');
  
  $('#emptyMsg').style.display = tasks.length ? 'none' : 'block';
};


$('#taskList').addEventListener('click', e => {
  if (e.target.classList.contains('del')) {
    tasks.splice(e.target.closest('li').dataset.i, 1);
    render();
  } else if (e.target.tagName === 'LI') {
    tasks[e.target.dataset.i].completed = !tasks[e.target.dataset.i].completed;
    render();
  }
});


$('#addBtn').onclick = () => {
  const v = $('#taskInput').value.trim();
  if (v) { tasks.push({text: v, completed: false}); render(); $('#taskInput').value = ''; }
};
render();