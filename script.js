let currentDate = "";
let gitLinks = [];

function loadData() {
  currentDate = document.getElementById("datePicker").value;

  let data = JSON.parse(localStorage.getItem(currentDate)) || {
    work: "",
    git: [],
    review: ""
  };

  document.getElementById("workInput").value = data.work;
  document.getElementById("reviewInput").value = data.review;

  gitLinks = data.git;
  displayGit();
}

function addGit() {
  let link = document.getElementById("gitLink").value;
  if (link) {
    gitLinks.push(link);
    document.getElementById("gitLink").value = "";
    displayGit();
  }
}

function displayGit() {
  let list = document.getElementById("gitList");
  list.innerHTML = "";

  gitLinks.forEach(link => {
    let li = document.createElement("li");
    li.innerHTML = `<a href="${link}" target="_blank">${link}</a>`;
    list.appendChild(li);
  });
}

function saveData() {
  let work = document.getElementById("workInput").value;

  if (!currentDate) {
    alert("Please select a date first.");
    return;
  }

  let data = {
  work: work,
  git: gitLinks,
  review: document.getElementById("reviewInput").value,
};

  localStorage.setItem(currentDate, JSON.stringify(data));

  updateSidebarLogs();
  alert("Saved!");
}
function updateSidebarLogs() {
  const list = document.getElementById("savedLogsList");
  list.innerHTML = "";

  const keys = Object.keys(localStorage).sort().reverse();

  keys.forEach((date, index) => {
    try {
      const data = JSON.parse(localStorage.getItem(date));

      if (!data || !data.work) return;

      const li = document.createElement("li");

      const dayName = new Date(date).toLocaleDateString("en-US", {
        weekday: "long"
      });

      li.innerHTML = `
        <span onclick="openDay('${date}')">
          <strong>${dayName}</strong> - ${date} <br>
<small>${data.work.substring(0, 20)}...</small>
        </span>
        <button onclick="deleteDay('${date}')">❌</button>
      `;

      list.appendChild(li);

    } catch {}
  });
}

function saveReview() {
  saveData();
}
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
}
window.onload = function () {
  updateSidebarLogs();
};

function openDay(date) {
  document.getElementById("datePicker").value = date;
  loadData();
  toggleSidebar();
}

function deleteDay(date) {
  if (confirm("Delete this entry?")) {
    localStorage.removeItem(date);
    updateSidebarLogs();
  }
}