// Données de démonstration (tu pourras les adapter)
const logements = [
  {
    id: 1,
    titre: "Studio étudiant – Point E",
    ville: "Dakar",
    quartier: "Point E",
    loyer: 80000,
    type: "Studio",
    distanceEcole: "10 min de l'ISM",
  },
  {
    id: 2,
    titre: "Chambre partagée – Ouest Foire",
    ville: "Dakar",
    quartier: "Ouest Foire",
    loyer: 50000,
    type: "Chambre",
    distanceEcole: "25 min du centre-ville",
  },
  {
    id: 3,
    titre: "Appartement 2 pièces – Thiès",
    ville: "Thiès",
    quartier: "Cité Ousmane Ngom",
    loyer: 60000,
    type: "Appartement",
    distanceEcole: "15 min de l'université",
  },
  {
    id: 4,
    titre: "Studio meublé – Sacré-Cœur 3",
    ville: "Dakar",
    quartier: "Sacré-Cœur",
    loyer: 90000,
    type: "Studio meublé",
    distanceEcole: "12 min VDN",
  },
  {
    id: 5,
    titre: "Chambre chez l’habitant – Liberté 6",
    ville: "Dakar",
    quartier: "Liberté 6",
    loyer: 45000,
    type: "Chambre",
    distanceEcole: "Bus direct vers plusieurs écoles",
  },
  {
    id: 6,
    titre: "Résidence étudiante – Diamniadio",
    ville: "Diamniadio",
    quartier: "Zone universitaire",
    loyer: 70000,
    type: "Résidence",
    distanceEcole: "Proche pôles universitaires",
  },
];

const transports = [
  {
    id: 1,
    nom: "Taxi Aliou",
    type: "aeroport",
    ville: "Dakar",
    tarif: 12000,
    note: "Habitué aux trajets AIBD → Dakar pour étudiants étrangers.",
  },
  {
    id: 2,
    nom: "Taxi Astou",
    type: "gare",
    ville: "Dakar",
    tarif: 8000,
    note: "Idéal pour gare routière → Point E / Sacré-Cœur.",
  },
  {
    id: 3,
    nom: "Taxi Mamadou",
    type: "aeroport",
    ville: "Thiès",
    tarif: 7000,
    note: "Trajets AIBD → Thiès, ponctuel et rassurant.",
  },
  {
    id: 4,
    nom: "Taxi Khady",
    type: "aeroport",
    ville: "Dakar",
    tarif: 13000,
    note: "Chauffeuse, parfaite pour étudiantes seules.",
  },
  {
    id: 5,
    nom: "Taxi Pape",
    type: "gare",
    ville: "Thiès",
    tarif: 6000,
    note: "Gare routière → quartiers étudiants, tarif fixe.",
  },
];

const universites = [
  {
    id: 1,
    nom: "ISM Dakar",
    ville: "Dakar",
    domaine: "Business",
    description: "Business school & management, très connectée au monde de l’entreprise.",
  },
  {
    id: 2,
    nom: "ESP",
    ville: "Dakar",
    domaine: "Ingénierie",
    description: "École d’ingénieurs orientée sciences, technologies et industrie.",
  },
  {
    id: 3,
    nom: "UVS",
    ville: "Dakar",
    domaine: "Informatique",
    description: "Université virtuelle, idéale pour étudiants connectés et mobiles.",
  },
  {
    id: 4,
    nom: "UCAD",
    ville: "Dakar",
    domaine: "Informatique",
    description: "Grande université publique avec plusieurs facultés et écoles.",
  },
  {
    id: 5,
    nom: "SupDéco",
    ville: "Dakar",
    domaine: "Business",
    description: "École supérieure de commerce et de management.",
  },
  {
    id: 6,
    nom: "Université de Thiès",
    ville: "Thiès",
    domaine: "Ingénierie",
    description: "Université régionale avec formations scientifiques et techniques.",
  },
];

const packs = [
  {
    id: 1,
    nom: "Pack Essentiel",
    label: "Budget",
    contenu: "Conseils + 1 proposition de logement + guide PDF d’arrivée.",
    prix: 0,
  },
  {
    id: 2,
    nom: "Pack Arrivée Sereine",
    label: "Standard",
    contenu: "Logement vérifié + taxi partenaire + support WhatsApp à l’arrivée.",
    prix: 15000,
  },
  {
    id: 3,
    nom: "Pack Premium Parents",
    label: "Premium",
    contenu: "Logement + transport + suivi + orientation école/université.",
    prix: 30000,
  },
  {
    id: 4,
    nom: "Pack Orientation +" ,
    label: "Orientation",
    contenu: "Aide au choix d’école + comparaison de 3 formations + mini coaching.",
    prix: 20000,
  },
];
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroButtons();
  renderLogements(logements);
  renderTransports(transports);
  renderUniversites(universites);
  renderPacks(packs);
  initLogementForm();
  initTransportForm();
  initUniversiteForm();
  initContactForm();
});

// Navigation entre sections
function initNavigation() {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.section;

      links.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      sections.forEach((s) => {
        s.classList.toggle("active", s.id === target);
      });
    });
  });
}

// Boutons du hero qui naviguent vers une section
function initHeroButtons() {
  const buttons = document.querySelectorAll("[data-section-target]");
  const sections = document.querySelectorAll(".section");
  const links = document.querySelectorAll(".nav-link");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.sectionTarget;

      links.forEach((l) => {
        l.classList.toggle("active", l.dataset.section === target);
      });

      sections.forEach((s) => {
        s.classList.toggle("active", s.id === target);
      });
    });
  });
}

// --- Rendu logements ---
function renderLogements(list) {
  const container = document.getElementById("logements-resultats");
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = "<p>Aucun logement trouvé pour ces critères.</p>";
    return;
  }

  list.forEach((log) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-tag">${log.ville} • ${log.quartier}</div>
      <h3 class="card-title">${log.titre}</h3>
      <p class="card-meta">${log.type} – ${log.loyer.toLocaleString()} CFA / mois</p>
      <p class="card-footer">${log.distanceEcole}</p>
    `;
    container.appendChild(card);
  });
}

function initLogementForm() {
  const form = document.getElementById("form-logements");
  const villeInput = document.getElementById("logement-ville");
  const budgetInput = document.getElementById("logement-budget");
  const resetBtn = document.getElementById("reset-logements");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ville = villeInput.value.trim().toLowerCase();
    const budget = budgetInput.value ? Number(budgetInput.value) : null;

    const filtered = logements.filter((log) => {
      const matchVille =
        !ville ||
        log.ville.toLowerCase().includes(ville) ||
        log.quartier.toLowerCase().includes(ville);
      const matchBudget = !budget || log.loyer <= budget;
      return matchVille && matchBudget;
    });

    renderLogements(filtered);
  });

  resetBtn.addEventListener("click", () => {
    villeInput.value = "";
    budgetInput.value = "";
    renderLogements(logements);
  });
}

// --- Rendu transports ---
function renderTransports(list) {
  const container = document.getElementById("transports-resultats");
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = "<p>Aucun transport trouvé pour ces critères.</p>";
    return;
  }

  list.forEach((t) => {
    const typeLabel =
      t.type === "aeroport" ? "Aéroport → logement" : "Gare routière → logement";
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-tag">${t.ville}</div>
      <h3 class="card-title">${t.nom}</h3>
      <p class="card-meta">${typeLabel}</p>
      <p class="card-meta">Tarif indicatif : ${t.tarif.toLocaleString()} CFA</p>
      <p class="card-footer">${t.note}</p>
    `;
    container.appendChild(card);
  });
}

function initTransportForm() {
  const form = document.getElementById("form-transports");
  const typeSelect = document.getElementById("transport-type");
  const villeSelect = document.getElementById("transport-ville");
  const resetBtn = document.getElementById("reset-transports");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = typeSelect.value;
    const ville = villeSelect.value;

    const filtered = transports.filter((t) => {
      const matchType = !type || t.type === type;
      const matchVille = !ville || t.ville === ville;
      return matchType && matchVille;
    });

    renderTransports(filtered);
  });

  resetBtn.addEventListener("click", () => {
    typeSelect.value = "";
    villeSelect.value = "";
    renderTransports(transports);
  });
}

// --- Rendu universités ---
function renderUniversites(list) {
  const container = document.getElementById("universites-resultats");
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = "<p>Aucune université trouvée pour ces critères.</p>";
    return;
  }

  list.forEach((u) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-tag">${u.ville}</div>
      <h3 class="card-title">${u.nom}</h3>
      <p class="card-meta">Domaine : ${u.domaine}</p>
      <p class="card-footer">${u.description}</p>
    `;
    container.appendChild(card);
  });
}

function initUniversiteForm() {
  const form = document.getElementById("form-universites");
  const villeInput = document.getElementById("universite-ville");
  const domaineSelect = document.getElementById("universite-domaine");
  const resetBtn = document.getElementById("reset-universites");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ville = villeInput.value.trim().toLowerCase();
    const domaine = domaineSelect.value;

    const filtered = universites.filter((u) => {
      const matchVille = !ville || u.ville.toLowerCase().includes(ville);
      const matchDomaine = !domaine || u.domaine === domaine;
      return matchVille && matchDomaine;
    });

    renderUniversites(filtered);
  });

  resetBtn.addEventListener("click", () => {
    villeInput.value = "";
    domaineSelect.value = "";
    renderUniversites(universites);
  });
}

// --- Rendu packs ---
function renderPacks(list) {
  const container = document.getElementById("packs-list");
  container.innerHTML = "";

  list.forEach((p) => {
    const prixLabel = p.prix === 0 ? "Gratuit" : `${p.prix.toLocaleString()} CFA`;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-tag">${p.label}</div>
      <h3 class="card-title">${p.nom}</h3>
      <p class="card-meta">${p.contenu}</p>
      <p class="card-footer">À partir de : ${prixLabel}</p>
    `;
    container.appendChild(card);
  });
}

// --- Contact (juste une simulation pour le moment) ---
function initContactForm() {
  const form = document.getElementById("form-contact");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Merci pour votre message ! Pour la démo, le formulaire n’envoie pas encore de mail.");
    form.reset();
  });
}
