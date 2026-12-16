const { DataTypes } = require("sequelize");
const sequelize = require("./db");

const Categorie = sequelize.define(
  "Categorie",
  {
    id_categorie: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom_categorie: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "categorie",
    timestamps: false,
  },
);

const Specialite = sequelize.define(
  "Specialite",
  {
    id_specialite: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom_specialite: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "specialite",
    timestamps: false,
  },
);

const Artisan = sequelize.define(
  "Artisan",
  {
    id_artisan: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    note: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: true,
    },
    ville: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    a_propos: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: { isEmail: true },
    },
    site_web: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    top: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "artisan",
    timestamps: false,
  },
);

// Relations (correspondent aux clés étrangères du MLD)
Categorie.hasMany(Specialite, { foreignKey: "id_categorie" });
Specialite.belongsTo(Categorie, { foreignKey: "id_categorie" });

Specialite.hasMany(Artisan, { foreignKey: "id_specialite" });
Artisan.belongsTo(Specialite, { foreignKey: "id_specialite" });

module.exports = { Categorie, Specialite, Artisan };
