require("dotenv").config();
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) cb(null, true);
    else cb(new Error("Format accepté : JPG, PNG ou WEBP."));
  }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(uploadDir));

const knowledge = {
  plastic: {
    label: "Plastique",
    products: [
      { name: "Pots de plantation", detail: "Réutiliser des contenants propres et adaptés comme pots, après préparation des bords.", level: "Facile", caution: "Éviter les contenants ayant stocké des produits toxiques." },
      { name: "Objets de rangement", detail: "Transformer certains emballages rigides en petits rangements après nettoyage et découpe prudente.", level: "Facile", caution: "Poncer ou protéger les bords coupants." },
      { name: "Éléments de mobilier recyclé", detail: "Les plastiques triés et broyés peuvent entrer dans une filière de fabrication de planches ou pièces recyclées.", level: "Avancé", caution: "Nécessite équipement, contrôle matière et procédé industriel adapté." }
    ]
  },
  paper: {
    label: "Papier et carton",
    products: [
      { name: "Papier recyclé artisanal", detail: "Les papiers non souillés peuvent être mis en pâte puis reformés en feuilles.", level: "Intermédiaire", caution: "Ne pas utiliser les papiers plastifiés ou souillés." },
      { name: "Emballages de protection", detail: "Le carton propre peut être découpé et assemblé en calages et boîtes.", level: "Facile", caution: "Vérifier la résistance avant tout usage de transport." },
      { name: "Objets décoratifs", detail: "Le carton peut servir à créer des maquettes, organisateurs et décorations.", level: "Facile", caution: "Protéger de l'humidité et des sources de chaleur." }
    ]
  },
  glass: {
    label: "Verre",
    products: [
      { name: "Vases et contenants décoratifs", detail: "Les bouteilles intactes peuvent être nettoyées et réemployées comme objets décoratifs.", level: "Facile", caution: "Ne pas découper le verre sans matériel et formation adaptés." },
      { name: "Mosaïque de verre", detail: "Le verre peut être transformé en éléments décoratifs par une filière équipée.", level: "Avancé", caution: "Le broyage et la découpe présentent des risques de coupure." }
    ]
  },
  organic: {
    label: "Déchets organiques",
    products: [
      { name: "Compost", detail: "Les épluchures et déchets végétaux adaptés peuvent être compostés pour enrichir le sol.", level: "Intermédiaire", caution: "Écarter viandes, huiles et déchets contaminés d'un compost domestique classique." },
      { name: "Paillage végétal", detail: "Certains résidus végétaux secs peuvent protéger le sol et limiter l'évaporation.", level: "Facile", caution: "Utiliser des végétaux sains, sans graines invasives ni produits chimiques." }
    ]
  },
  metal: {
    label: "Métal",
    products: [
      { name: "Objets utilitaires réemployés", detail: "Certains contenants métalliques propres peuvent être réutilisés après contrôle.", level: "Intermédiaire", caution: "Éliminer les arêtes coupantes et vérifier l'absence de résidus dangereux." },
      { name: "Pièces métalliques refabriquées", detail: "Les métaux triés peuvent être fondus et refaçonnés par une filière professionnelle.", level: "Avancé", caution: "La fusion exige des installations industrielles et des protections spécialisées." }
    ]
  },
  textile: {
    label: "Textile",
    products: [
      { name: "Sacs réutilisables", detail: "Des tissus solides et propres peuvent être découpés et cousus en sacs.", level: "Intermédiaire", caution: "Écarter les textiles contaminés ou moisis." },
      { name: "Chiffons et accessoires", detail: "Les textiles usagés adaptés peuvent devenir chiffons, rembourrage ou accessoires.", level: "Facile", caution: "Trier selon la composition et l'état du tissu." }
    ]
  }
};

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "Horizon Pur" }));

app.post("/api/analyze", upload.single("wasteImage"), (req, res) => {
  const material = req.body.material;
  const quantity = Number(req.body.quantity || 1);
  const condition = req.body.condition || "unknown";
  if (!knowledge[material]) return res.status(400).json({ error: "Sélectionne une matière valide." });
  if (!Number.isFinite(quantity) || quantity <= 0) return res.status(400).json({ error: "La quantité doit être supérieure à zéro." });

  const item = knowledge[material];
  const products = item.products.map(p => ({
    ...p,
    suitability: condition === "dirty" ? "Nettoyage et vérification nécessaires avant réemploi." : "Possibilité à étudier selon la qualité réelle de la matière."
  }));
  res.json({
    material: item.label,
    quantity,
    imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
    analysisType: "Règles de valorisation guidées",
    notice: "Cette première version utilise la matière choisie par l'utilisateur. La reconnaissance automatique par IA à partir de la photo sera intégrée dans une prochaine étape.",
    products
  });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || "Une erreur est survenue." });
});

app.listen(PORT, () => console.log(`Horizon Pur est lancé : http://localhost:${PORT}`));
