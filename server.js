
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PR SOCIAL SMART</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  background: #0b1020;
  color: #f4f6ff;
  font-family: Arial, sans-serif;
}

header {
  background: #151d35;
  padding: 22px;
}

h1 { color: #a78bfa; margin: 0; }

header p, small { color: #aab4d0; }

main {
  max-width: 850px;
  margin: auto;
  padding: 15px;
}

.card {
  background: #151d35;
  border: 1px solid #293454;
  border-radius: 14px;
  padding: 16px;
  margin: 12px 0;
}

h2 {
  font-size: 17px;
  color: #c4b5fd;
  margin-top: 0;
}

.balance {
  font-size: 32px;
  color: #4ade80;
  font-weight: bold;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.value {
  font-size: 22px;
  font-weight: bold;
  margin-top: 8px;
}

input, button {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #394565;
  margin: 6px 0;
  font-size: 15px;
}

input {
  background: #0b1020;
  color: white;
}

button {
  background: #8061dc;
  color: white;
  border: 0;
  font-weight: bold;
  cursor: pointer;
}

button.secondary { background: #293454; }

.item, .network {
  padding: 12px;
  background: #202b48;
  border-radius: 9px;
  margin: 8px 0;
}

.green { color: #4ade80; }
.yellow { color: #fbbf24; }
.error { color: #fb7185; }

footer {
  text-align: center;
  color: #8995b4;
  padding: 20px;
  font-size: 12px;
}

@media(max-width:480px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
</style>
</head>

<body>

<header>
  <h1>PR SOCIAL SMART</h1>
  <p>Votre tableau de bord personnel</p>
</header>

<main>

<div class="card">
  <h2>Mon solde enregistré</h2>
  <div class="balance" id="balance">$0.0000</div>
  <small>Montant saisi manuellement</small>
</div>

<div class="grid">
  <div class="card">
    <h2>Gains du jour</h2>
    <div class="value" id="today">$0.0000</div>
  </div>

  <div class="card">
    <h2>Gains totaux</h2>
    <div class="value" id="total">$0.0000</div>
  </div>

  <div class="card">
    <h2>Tâches terminées</h2>
    <div class="value" id="count">0</div>
  </div>

  <div class="card">
    <h2>Objectif du jour</h2>
    <div class="value" id="goalView">$1.0000</div>
  </div>
</div>

<div class="card">
  <h2>Mon objectif quotidien ($)</h2>
  <input id="goal" type="number" min="0.0001"
    step="0.01" placeholder="Exemple : 1.00">
  <button id="saveGoalBtn">Enregistrer l'objectif</button>
</div>

<div class="card">
  <h2>Ajouter une tâche terminée</h2>

  <input id="taskName"
    type="text"
    placeholder="Nom de la tâche ou du réseau">

  <input id="taskAmount"
    type="number"
    min="0.0001"
    step="0.0001"
    placeholder="Gain en dollars">

  <button id="addTaskBtn">Enregistrer la tâche</button>
</div>

<div class="card">
  <h2>Historique des tâches</h2>
  <div id="history">Aucune activité disponible.</div>
  <button class="secondary" id="clearBtn">Effacer l'historique</button>
</div>

<div class="card">
  <h2>Mes réseaux sociaux</h2>
  <div id="networks"></div>
</div>

<div class="card">
  <h2>État de connexion</h2>
  <p class="green">● Serveur en ligne</p>
  <p class="yellow">● API PR.SOCIAL non connectée</p>
  <small>Les données sont enregistrées dans ce navigateur sur votre appareil.</small>
  <p id="status"></p>
  <p id="errorMessage" class="error"></p>
</div>

</main>

<footer>PR SOCIAL SMART · Tableau de bord personnel</footer>

<script>
(function () {
  "use strict";

  const KEY = "prSocialSmartData";

  let data = {
    tasks: [],
    goal: 1,
    networks: {}
  };

  const networkNames = [
    "Facebook",
    "TikTok",
    "Instagram",
    "Telegram",
    "YouTube",
    "X"
  ];

  const el = id => document.getElementById(id);

  function showStatus(message, isError) {
    el("status").textContent = isError ? "" : message;
    el("errorMessage").textContent = isError ? message : "";
  }

  function money(value) {
    return "$" + Number(value).toFixed(4);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    });
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (parsed && typeof parsed === "object") {
          data.tasks = Array.isArray(parsed.tasks)
            ? parsed.tasks.filter(t =>
                t &&
                typeof t.name === "string" &&
                Number.isFinite(Number(t.amount)) &&
                Number(t.amount) > 0 &&
                !isNaN(Date.parse(t.date))
              )
            : [];

          data.goal =
            Number(parsed.goal) > 0 ? Number(parsed.goal) : 1;

          data.networks =
            parsed.networks &&
            typeof parsed.networks === "object"
              ? parsed.networks
              : {};
        }
      }
    } catch (error) {
      showStatus("Erreur de lecture : " + error.message, true);
    }
  }

  function saveData() {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      showStatus("Données enregistrées avec succès.", false);
      render();
    } catch (error) {
      showStatus("Erreur de sauvegarde : " + error.message, true);
    }
  }

  function addTask() {
    const name = el("taskName").value.trim();
    const amount = Number(el("taskAmount").value);

    if (!name) {
      alert("Entrez le nom de la tâche.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Entrez un gain supérieur à zéro.");
      return;
    }

    data.tasks.unshift({
      name: name,
      amount: amount,
      date: new Date().toISOString()
    });

    saveData();

    el("taskName").value = "";
    el("taskAmount").value = "";
  }

  function saveGoal() {
    const value = Number(el("goal").value);

    if (!Number.isFinite(value) || value <= 0) {
      alert("Entrez un objectif valide.");
      return;
    }

    data.goal = value;
    saveData();
  }

  function clearHistory() {
    if (!confirm("Effacer tout l'historique enregistré ?")) {
      return;
    }

    data.tasks = [];
    saveData();
  }

  function toggleNetwork(name) {
    data.networks[name] = !data.networks[name];
    saveData();
  }

  function render() {
    const total = data.tasks.reduce(
      (sum, task) => sum + Number(task.amount), 0
    );

    const today = new Date().toDateString();

    const daily = data.tasks
      .filter(task =>
        new Date(task.date).toDateString() === today
      )
      .reduce((sum, task) => sum + Number(task.amount), 0);

    el("balance").textContent = money(total);
    el("today").textContent = money(daily);
    el("total").textContent = money(total);
    el("count").textContent = data.tasks.length;
    el("goalView").textContent = money(data.goal);
    el("goal").value = data.goal;

    if (data.tasks.length === 0) {
      el("history").textContent = "Aucune activité disponible.";
    } else {
      el("history").innerHTML = data.tasks.map(task =>
        '<div class="item">' +
        '<b>' + escapeHTML(task.name) + '</b><br>' +
        '<span class="green">+' + money(task.amount) + '</span><br>' +
        '<small>' +
        new Date(task.date).toLocaleString() +
        '</small></div>'
      ).join("");
    }

    el("networks").innerHTML = networkNames.map(name => {
      const connected = data.networks[name] === true;

      return '<div class="network">' +
        escapeHTML(name) + ' — ' +
        (connected ? "Enregistré" : "Non connecté") +
        '<button class="secondary networkButton" data-network="' +
        escapeHTML(name) + '">' +
        (connected ? "Retirer" : "Marquer comme connecté") +
        '</button></div>';
    }).join("");

    document.querySelectorAll(".networkButton").forEach(button => {
      button.addEventListener("click", function () {
        toggleNetwork(this.dataset.network);
      });
    });
  }

  el("addTaskBtn").addEventListener("click", addTask);
  el("saveGoalBtn").addEventListener("click", saveGoal);
  el("clearBtn").addEventListener("click", clearHistory);

  loadData();
  render();

  showStatus("Tableau de bord prêt.", false);

  window.addEventListener("error", function (event) {
    showStatus("Erreur JavaScript : " + event.message, true);
  });

})();
</script>

</body>
</html>`);
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "PR SOCIAL SMART"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("PR SOCIAL SMART running on port " + PORT);
});
