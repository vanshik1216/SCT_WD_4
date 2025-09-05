const task=document.querySelector('#task')
const time=document.querySelector('#time')
const button=document.querySelector('#add')
const list=document.querySelector('#taskList')
button.addEventListener('click',(e)=>{
  e.preventDefault()
    const taskvalue=task.value.trim();
    const timevalue=time.value;
    if(taskvalue==""){alert("Enter task")
      return};
      if(timevalue==""){alert("Enter deadline")
        return};
    const li = document.createElement("li");
    li.innerHTML=`
        <span class="task-text">${taskvalue}</span>
        <span class="task-date">${timevalue || ""}</span>
        <div class="actions">
          <button class="complete-btn">✔</button>
          <button class="delete-btn">✖</button>
        </div>
    `
    li.querySelector(".delete-btn").addEventListener("click", function() {
      li.remove();
    });
    list.appendChild(li)
    task.value = "";
    time.value = "";
})