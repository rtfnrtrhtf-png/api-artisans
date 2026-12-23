require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./db");
const { Artisan, Specialite, Categorie } = require("./models");

const app = express();
const PORT = process.env.PORT || 3000;

const originesAutorisees = [
  "http://localhost:5173",
  process.env.SITE_URL,
].filter(Boolean);
app.use(cors({ origin: originesAutorisees }));

app.get("/", (req, res) => {
  res.json({ message: "API Trouve ton artisan en ligne" });
});

app.get("/artisans", async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: {
        model: Specialite,
        include: { model: Categorie },
      },
      order: [["nom", "ASC"]],
    });
    res.json(artisans);
  } catch (err) {
    res.status(500).json({ erreur: "Impossible de récupérer les artisans" });
  }
});

app.get("/artisans/top", async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      where: { top: true },
      include: {
        model: Specialite,
        include: { model: Categorie },
      },
      limit: 3,
    });
    res.json(artisans);
  } catch (err) {
    res
      .status(500)
      .json({ erreur: "Impossible de récupérer les artisans du mois" });
  }
});

app.get("/artisans/:id", async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: {
        model: Specialite,
        include: { model: Categorie },
      },
    });
    if (!artisan) {
      return res.status(404).json({ erreur: "Artisan introuvable" });
    }
    res.json(artisan);
  } catch (err) {
    res.status(500).json({ erreur: "Impossible de récupérer cet artisan" });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

sequelize
  .authenticate()
  .then(() => console.log("Connexion MySQL réussie"))
  .catch((err) => console.error("Erreur MySQL :", err.message));
