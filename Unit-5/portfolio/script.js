const list = document.getElementById("skillList");

list.addEventListener("click", event => {
  const note = event.target.closest("li");
  if (note) note.classList.toggle("open");
});

fetch("student.json")
  .then(response => response.json())
  .then(student => {
    document.getElementById("name").textContent = student.name;
    list.innerHTML = "";
    student.skills.forEach(skill => {
      const item = document.createElement("li");
      item.tabIndex = 0;
      item.textContent = skill.title;
      const detail = document.createElement("span");
      detail.textContent = skill.detail;
      item.appendChild(detail);
      list.appendChild(item);
    });
  })
  .catch(error => console.log("Could not load student.json", error));