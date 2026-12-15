
const key = "prSocialSmartData";
let data = { tasks: [], goal: 1, networks: {} };

try {
  const saved = localStorage.getItem(key);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === "object") {
      data.tasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
      data.goal = Number(parsed.goal) || 1;
      data.networks = parsed.networks || {};
    }
  }
} catch (error) {
  console.error(error);
}

function money(n) {
  return "$" + Number(n).toFixed(4);
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    alert("Erreur de sauvegarde : " + error.message);
  }
  render();
}

window.addTask = function() {
  const name = document.getElementById("taskName").value.trim();
  const amount = Number(document.getElementById("taskAmount").value);

  if (!name || !Number.isFinite(amount) || amount <= 0) {
    alert("Entrez un nom et un gain supérieur à zéro.");
    return;
  }

  data.tasks.unshift({
    name: name,
    amount: amount,
    date: new Date().toISOString()
  });

  document.getElementById("taskName").value = "";
  document.getElementById("taskAmount").value = "";
  save();
};

window.saveGoal = function() {
  const v = Number(document.getElementById("goal").value);
  if (!Number.isFinite(v) || v <= 0) {
    alert("Entrez un objectif valide.");
    return;
  }
  data.goal = v;
  save();
};

window.clearHistory = function() {
  if (confirm("Effacer tout l'historique enregistré ?")) {
    data.tasks = [];
    save();
  }
};

window.toggleNetwork = function(name) {
  data.networks[name] = !data.networks[name];
  save();
};

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function render() {
  const total = data.tasks.reduce((s, t) => s + Number(t.amount), 0);
  const today = new Date().toDateString();

  const daily = data.tasks
    .filter(t => new Date(t.date).toDateString() === today)
    .reduce((s, t) => s + Number(t.amount), 0);

  document.getElementById("balance").textContent = money(total);
  document.getElementById("today").textContent = money(daily);
  document.getElementById("total").textContent = money(total);
  document.getElementById("count").textContent = data.tasks.length;
  document.getElementById("goalView").textContent = money(data.goal);
  document.getElementById("goal").value = data.goal;

  document.getElementById("history").innerHTML =
    data.tasks.length
      ? data.tasks.map(t =>
          '<div class="item"><b>' + escapeHTML(t.name) +
          '</b><br><span class="green">+' + money(t.amount) +
          '</span><br><small>' +
          new Date(t.date).toLocaleString() + '</small></div>'
        ).join("")
      : "Aucune activité disponible.";

  const names = ["Facebook", "TikTok", "Instagram", "Telegram", "YouTube", "X"];

  document.getElementById("networks").innerHTML = names.map(n =>
    '<div class="network">' + n + ' — ' +
    (data.networks[n] ? "Enregistré" : "Non connecté") +
    '<button class="secondary" onclick="toggleNetwork(\'' + n + '\')">' +
    (data.networks[n] ? "Retirer" : "Marquer comme connecté") +
    '</button></div>'
  ).join("");
}

render();
