
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PR SOCIAL SMART</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b1020;color:#f4f6ff;font-family:Arial,sans-serif}
header{background:#151d35;padding:22px}
h1{color:#a78bfa;margin:0}
header p,small{color:#aab4d0}
main{max-width:850px;margin:auto;padding:15px}
.card{background:#151d35;border:1px solid #293454;border-radius:14px;padding:16px;margin:12px 0}
h2{font-size:17px;color:#c4b5fd;margin-top:0}
.balance{font-size:32px;color:#4ade80;font-weight:bold}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.value{font-size:22px;font-weight:bold;margin-top:8px}
input,button{width:100%;padding:12px;border-radius:8px;border:1px solid #394565;margin:6px 0;font-size:15px}
input{background:#0b1020;color:white}
button{background:#8061dc;color:white;border:0;font-weight:bold}
button.secondary{background:#293454}
.item{padding:12px;background:#202b48;border-radius:9px;margin:8px 0}
.item button{width:auto;padding:8px 12px}
.green{color:#4ade80}.yellow{color:#fbbf24}
.network{padding:10px;background:#202b48;border-radius:8px;margin:6px 0}
footer{text-align:center;color:#8995b4;padding:20px;font-size:12px}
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
<div class="balance" id="balance">$0.00</div>
<small>Montant saisi manuellement</small>
</div>
<div class="grid">
<div class="card"><h2>Gains du jour</h2><div class="value" id="today">$0.00</div></div>
<div class="card"><h2>Gains totaux</h2><div class="value" id="total">$0.00</div></div>
<div class="card"><h2>Tâches terminées</h2><div class="value" id="count">0</div></div>
<div class="card"><h2>Objectif du jour</h2><div class="value" id="goalView">$1.00</div></div>
</div>

<div class="card">
<h2>Mon objectif quotidien ($)</h2>
<input id="goal" type="number" min="0" step="0.01" placeholder="Exemple : 1.00">
<button onclick="saveGoal()">Enregistrer l'objectif</button>
</div>

<div class="card">
<h2>Ajouter une tâche terminée</h2>
<input id="taskName" placeholder="Nom de la tâche ou du réseau">
<input id="taskAmount" type="number" min="0" step="0.0001" placeholder="Gain en dollars">
<button onclick="addTask()">Enregistrer la tâche</button>
</div>

<div class="card">
<h2>Historique des tâches</h2>
<div id="history">Aucune activité disponible.</div>
<button class="secondary" onclick="clearHistory()">Effacer l'historique</button>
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
</div>
</main>
<footer>PR SOCIAL SMART · Tableau de bord personnel</footer>

<script>
const key = "prSocialSmartData";
let data = {tasks: [], goal: 1, networks: {}};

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
  console.error("Erreur de stockage :", error);
}


function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    alert("Impossible de sauvegarder dans ce navigateur.");
  }
  render();
}

function money(n) {
  return "$" + Number(n).toFixed(4);
}

function addTask(){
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
}
function saveGoal(){
 const v=Number(document.getElementById("goal").value);
 if(!Number.isFinite(v)||v<=0){alert("Entrez un objectif valide.");return;}
 data.goal=v;save();
}
function clearHistory(){
 if(confirm("Effacer tout l'historique enregistré ?")){
 data.tasks=[];save();
 }
}
function toggleNetwork(name){
 data.networks[name]=!data.networks[name];save();
}
function render(){
 const total=data.tasks.reduce((s,t)=>s+t.amount,0);
 const today=new Date().toDateString();
 const daily=data.tasks.filter(t=>new Date(t.date).toDateString()===today).reduce((s,t)=>s+t.amount,0);
 document.getElementById("balance").textContent=money(total);
 document.getElementById("today").textContent=money(daily);
 document.getElementById("total").textContent=money(total);
 document.getElementById("count").textContent=data.tasks.length;
 document.getElementById("goalView").textContent=money(data.goal);
 document.getElementById("goal").value=data.goal;
 document.getElementById("history").innerHTML=data.tasks.length?data.tasks.map(t=>
 '<div class="item"><b>'+escapeHTML(t.name)+'</b><br><span class="green">+'+money(t.amount)+'</span><br><small>'+new Date(t.date).toLocaleString()+'</small></div>'
 ).join(""):"Aucune activité disponible.";
 const names=["Facebook","TikTok","Instagram","Telegram","YouTube","X"];
 document.getElementById("networks").innerHTML=names.map(n=>
 '<div class="network">'+n+' — '+(data.networks[n]?"Enregistré":"Non connecté")+
 '<button class="secondary" onclick="toggleNetwork(\''+n+'\')">'+(data.networks[n]?"Retirer":"Marquer comme connecté")+'</button></div>'
 ).join("");
}
function escapeHTML(s){
 return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
render();
</script>
</body>
</html>`);
});

app.get("/health",(req,res)=>res.json({status:"ok"}));

app.listen(PORT,"0.0.0.0",()=>{
 console.log("PR SOCIAL SMART running on port "+PORT);
});
