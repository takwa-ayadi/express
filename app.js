const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Définir le moteur de template
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir les fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Middleware pour vérifier les heures de travail
function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Dimanche, 1 = Lundi, ...
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Autoriser l'accès
  } else {
    res.send("<h1>⏰ Désolé, l'application est disponible uniquement du lundi au vendredi de 9h à 17h.</h1>");
  }
}

app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
