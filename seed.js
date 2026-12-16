const sequelize = require("./db");
const { Categorie, Specialite, Artisan } = require("./models");

const categories = ["Alimentation", "Bâtiment", "Fabrication", "Services"];

// [nom, spécialité, catégorie]
const specialites = [
  ["Boucher", "Alimentation"],
  ["Boulanger", "Alimentation"],
  ["Chocolatier", "Alimentation"],
  ["Traiteur", "Alimentation"],
  ["Chauffagiste", "Bâtiment"],
  ["Electricien", "Bâtiment"],
  ["Menuisier", "Bâtiment"],
  ["Plombier", "Bâtiment"],
  ["Bijoutier", "Fabrication"],
  ["Couturier", "Fabrication"],
  ["Ferronier", "Fabrication"],
  ["Coiffeur", "Services"],
  ["Fleuriste", "Services"],
  ["Toiletteur", "Services"],
  ["Webdesign", "Services"],
];

const APROPOS = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

// [nom, spécialité, note, ville, a_propos, email, site_web, top]
const artisans = [
  [
    "Boucherie Dumont",
    "Boucher",
    4.5,
    "Lyon",
    APROPOS,
    "boucherie.dumond@gmail.com",
    null,
    false,
  ],
  [
    "Au pain chaud",
    "Boulanger",
    4.8,
    "Montélimar",
    APROPOS,
    "aupainchaud@hotmail.com",
    null,
    true,
  ],
  [
    "Chocolaterie Labbé",
    "Chocolatier",
    4.9,
    "Lyon",
    APROPOS,
    "chocolaterie-labbe@gmail.com",
    "https://chocolaterie-labbe.fr",
    false,
  ],
  [
    "Traiteur Truchon",
    "Traiteur",
    4.1,
    "Lyon",
    APROPOS,
    "contact@truchon-traiteur.fr",
    "https://truchon-traiteur.fr",
    false,
  ],
  [
    "Orville Salmons",
    "Chauffagiste",
    5.0,
    "Evian",
    APROPOS,
    "o-salmons@live.com",
    null,
    true,
  ],
  [
    "Mont Blanc Eléctricité",
    "Electricien",
    4.5,
    "Chamonix",
    APROPOS,
    "contact@mont-blanc-electricite.com",
    "https://mont-blanc-electricite.com",
    false,
  ],
  [
    "Boutot & fils",
    "Menuisier",
    4.7,
    "Bourg-en-bresse",
    APROPOS,
    "boutot-menuiserie@gmail.com",
    "https://boutot-menuiserie.com",
    false,
  ],
  [
    "Vallis Bellemare",
    "Plombier",
    4.0,
    "Vienne",
    APROPOS,
    "v.bellemare@gmail.com",
    "https://plomberie-bellemare.com",
    false,
  ],
  [
    "Claude Quinn",
    "Bijoutier",
    4.2,
    "Aix-les-bains",
    APROPOS,
    "claude.quinn@gmail.com",
    null,
    false,
  ],
  [
    "Amitee Lécuyer",
    "Couturier",
    4.5,
    "Annecy",
    APROPOS,
    "a.amitee@hotmail.com",
    "https://lecuyer-couture.com",
    false,
  ],
  [
    "Ernest Carignan",
    "Ferronier",
    5.0,
    "Le Puy-en-Velay",
    APROPOS,
    "e-carigan@hotmail.com",
    null,
    false,
  ],
  [
    "Royden Charbonneau",
    "Coiffeur",
    3.8,
    "Saint-Priest",
    APROPOS,
    "r.charbonneau@gmail.com",
    null,
    false,
  ],
  [
    "Leala Dennis",
    "Coiffeur",
    3.8,
    "Chambéry",
    APROPOS,
    "l.dennos@hotmail.fr",
    "https://coiffure-leala-chambery.fr",
    false,
  ],
  [
    "C'est sup'hair",
    "Coiffeur",
    4.1,
    "Romans-sur-Isère",
    APROPOS,
    "sup-hair@gmail.com",
    "https://sup-hair.fr",
    false,
  ],
  [
    "Le monde des fleurs",
    "Fleuriste",
    4.6,
    "Annonay",
    APROPOS,
    "contact@le-monde-des-fleurs-annonay.fr",
    "https://le-monde-des-fleurs-annonay.fr",
    false,
  ],
  [
    "Valérie Laderoute",
    "Toiletteur",
    4.5,
    "Valence",
    APROPOS,
    "v-laredoute@gmail.com",
    null,
    false,
  ],
  [
    "CM Graphisme",
    "Webdesign",
    4.4,
    "Valence",
    APROPOS,
    "contact@cm-graphisme.com",
    "https://cm-graphisme.com",
    false,
  ],
];

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  // 1. Catégories
  const mapCategorie = {};
  for (const nom of categories) {
    const [cat] = await Categorie.findOrCreate({
      where: { nom_categorie: nom },
    });
    mapCategorie[nom] = cat.id_categorie;
  }

  // 2. Spécialités
  const mapSpecialite = {};
  for (const [nom, categorie] of specialites) {
    const [spe] = await Specialite.findOrCreate({
      where: { nom_specialite: nom },
      defaults: { id_categorie: mapCategorie[categorie] },
    });
    mapSpecialite[nom] = spe.id_specialite;
  }

  // 3. Artisans (on évite les doublons grâce à l'email)
  for (const [
    nom,
    specialite,
    note,
    ville,
    apropos,
    email,
    site,
    top,
  ] of artisans) {
    await Artisan.findOrCreate({
      where: { email },
      defaults: {
        nom,
        note,
        ville,
        a_propos: apropos,
        site_web: site,
        top,
        id_specialite: mapSpecialite[specialite],
      },
    });
  }

  const nb = await Artisan.count();
  console.log(
    `Import terminé : ${categories.length} catégories, ${specialites.length} spécialités, ${nb} artisans`,
  );
  await sequelize.close();
}

main().catch((err) => {
  console.error("Erreur d'import :", err.message);
  process.exit(1);
});
