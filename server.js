
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PR SOCIAL SMART</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b1020;color:#f4f6ff;font-family:Arial,sans-serif}
header{padding:24px 18px;background:#151d35;border-bottom:1px solid #293454}
h1{margin:0;color:#a78bfa;font-size:25px}
header p{color:#aab4d0;margin-bottom:0}
main{padding:18px;max-width:900px;margin:auto}
.card{background:#151d35;border:1px solid #293454;border-radius:15px;padding:18px;margin-bottom:15px}
h2{font-size:17px;margin-top:0;color:#c4b5fd}
.balance{font-size:34px;font-weight:bold;color:#4ade80;margin:12px 0}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.value{font-size:23px;font-weight:bold;margin-top:9px}
small{color:#aab4d0}
.networks{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.network{background:#202b48;padding:13px;border-radius:10px}
.status{color:#fbbf24;font-size:12px}
footer{text-align:center;color:#8995b4;padding:25px;font-size:12px}
</style>
</head>
<body>
<header>
<h1>PR SOCIAL SMART</h1>
<p>Votre tableau de bord personnel</p>
</header>
<main>
<div class="card">
<h2>Mon solde</h2>
<div class="balance">$0.00</div>
<small>Solde indicatif — connexion API non activée</small>
</div>
<div class="grid">
<div class="card">
<h2>Gains du jour</h2>
<div class="value">$0.00</div>
</div>
<div class="card">
<h2>En attente</h2>
<div class="value">$0.00</div>
</div>
<div class="card">
<h2>Tâches terminées</h2>
<div class="value">0</div>
</div>
<div class="card">
<h2>Retraits</h2>
<div class="value">$0.00</div>
</div>
</div>
<div class="card">
<h2>Mes réseaux sociaux</h2>
<div class="networks">
<div class="network">Facebook<br><span class="status">Non connecté</span></div>
<div class="network">TikTok<br><span class="status">Non connecté</span></div>
<div class="network">Instagram<br><span class="status">Non connecté</span></div>
<div class="network">Telegram<br><span class="status">Non connecté</span></div>
<div class="network">YouTube<br><span class="status">Non connecté</span></div>
<div class="network">X<br><span class="status">Non connecté</span></div>
</div>
</div>
<div class="card">
<h2>Historique des activités</h2>
<p>Aucune activité disponible pour le moment.</p>
</div>
<div class="card">
<h2>État de connexion</h2>
<p style="color:#4ade80">● Serveur en ligne</p>
<p style="color:#fbbf24">● API PR.SOCIAL non connectée</p>
</div>
</main>
<footer>PR SOCIAL SMART · Tableau de bord personnel</footer>
</body>
</html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(\`PR SOCIAL SMART running on port \${PORT}\`);
});
