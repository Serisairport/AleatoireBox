
let livraisons = [];
let zones = [];

function sauvegarderNoms() {
  livraisons = document.getElementById("livraisonInput").value.split("\n").filter(l => l.trim());
  zones = document.getElementById("zoneInput").value.split("\n").filter(z => z.trim());
  alert("Noms sauvegardés !");
}

function genererTirage() {
  const ifCount = Math.floor(livraisons.length * 0.25);
  const indicesIF = new Set();
  while (indicesIF.size < ifCount) {
    indicesIF.add(Math.floor(Math.random() * livraisons.length));
  }

  const tirageLivraisons = livraisons.map((nom, i) => ({
    nom,
    statut: indicesIF.has(i) ? "IF" : "Exempt"
  }));

  const tirageZones = [];
  while (tirageZones.length < 3 && zones.length >= 3) {
    const index = Math.floor(Math.random() * zones.length);
    const zone = zones[index];
    if (!tirageZones.includes(zone)) {
      tirageZones.push(zone);
    }
  }

  const html = `
    <h3>Livraisons</h3>
    <ul>${tirageLivraisons.map(l => `<li>${l.nom} : ${l.statut}</li>`).join("")}</ul>
    <h3>Zones sélectionnées</h3>
    <ul>${tirageZones.map(z => `<li>${z}</li>`).join("")}</ul>
  `;
  document.getElementById("resultat").innerHTML = html;

  // Stocker pour export
  window.tirageLivraisons = tirageLivraisons;
  window.tirageZones = tirageZones;
}

function exporterPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Résultat des tirages", 10, 10);
  window.tirageLivraisons.forEach((l, i) => {
    doc.text(`${l.nom} : ${l.statut}`, 10, 20 + i * 10);
  });
  window.tirageZones.forEach((z, i) => {
    doc.text(`Zone ${i + 1} : ${z}`, 10, 120 + i * 10);
  });
  doc.save("tirage.pdf");
}

function exporterExcel() {
  const data = [
    ["Livraison", "Statut"],
    ...window.tirageLivraisons.map(l => [l.nom, l.statut]),
    [],
    ["Zones sélectionnées"],
    ...window.tirageZones.map(z => [z])
  ];
  const sheet = XLSX.utils.aoa_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet, "Tirage");
  XLSX.writeFile(workbook, "tirage.xlsx");
}

// ?? Firebase
const firebaseConfig = {
  apiKey: "TON_API_KEY",
  authDomain: "TON_PROJET.firebaseapp.com",
  projectId: "TON_PROJET",
  storageBucket: "TON_PROJET.appspot.com",
  messagingSenderId: "TON_ID",
  appId: "TON_APP_ID"
};

firebase.initializeApp(var admin = require("firebase-admin");

var serviceAccount = require("path/to/serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
);
const db = firebase.firestore();

function sauvegarderFirebase() {
  db.collection("tirages").add({
    livraisons: window.tirageLivraisons,
    zones: window.tirageZones,
    date: new Date().toISOString()
  }).then(() => {
    alert("Tirage sauvegardé dans Firebase !");
  });
}
