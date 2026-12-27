
const form = document.getElementById("lessonForm");
const result = document.getElementById("result");
const sheet = document.getElementById("sheet");

const esc = value => String(value || "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const get = id => document.getElementById(id).value.trim();

  const level = get("level");
  const subject = get("subject");
  const activity = get("activity");
  const duration = get("duration");
  const title = get("title");
  const objective = get("objective");
  const sessions = Number(get("sessions"));
  const materials = get("materials");

  if (!activity || !title || !objective) {
    alert("Veuillez remplir l'activité, le titre et l'objectif.");
    return;
  }

  const phases = [
    ["Révision", "Rappelle les notions déjà étudiées.", "Répondent aux questions."],
    ["Mise en situation", "Présente une situation de départ.", "Observent et réagissent."],
    ["Recherche / Découverte", "Présente le support et guide la recherche.", "Cherchent et proposent des réponses."],
    ["Analyse / Réflexion", "Pose des questions et fait comparer les réponses.", "Analysent et expliquent."],
    ["Institutionnalisation", "Fait formuler et explique la règle.", "Formulent et retiennent la règle."],
    ["Synthèse / Trace écrite", "Fait formuler la règle et écrit la trace écrite au tableau.", "Formulent la synthèse, lisent et copient la trace écrite dans leurs cahiers."],"Application", "Propose des exercices progressifs.", "Résolvent les exercices."],
    ["Application", "Propose des exercices progressifs pour vérifier la compréhension.", "Résolvent les exercices individuellement puis corrigent."],["Évaluation", "Propose une tâche individuelle.", "Réalisent le travail individuellement."]
  ];

  let content = `
    <h2 class="sheet-title">FICHE PÉDAGOGIQUE</h2>
    <div class="meta">
      <p><b>Niveau :</b> ${esc(level)}</p>
      <p><b>Discipline :</b> ${esc(subject)}</p>
      <p><b>Activité :</b> ${esc(activity)}</p>
      <p><b>Titre :</b> ${esc(title)}</p>
      <p><b>Durée :</b> ${esc(duration)} minutes</p>
      <p><b>Objectif d'apprentissage :</b> ${esc(objective)}</p>
      <p><b>Matériel :</b> ${esc(materials)}</p>
    </div>
  `;

  for (let n = 1; n <= sessions; n++) {
    content += `
      <h3>SÉANCE ${n}</h3>
      <table class="sheet-table">
        <thead>
          <tr>
            <th>Étapes</th>
            <th>Activités du maître</th>
            <th>Activités des élèves</th>
          </tr>
        </thead>
        <tbody>
          ${phases.map(p => `
            <tr>
              <td>${p[0]}</td>
              <td>${p[1]}</td>
              <td>${p[2]}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  content += `
    <h3>TRACE ÉCRITE / JE RETIENS</h3>
    <p>À compléter avec la règle ou la notion étudiée.</p>
    <h3>REMÉDIATION</h3>
    <p>Reprendre la notion avec des exercices adaptés aux difficultés des élèves.</p>
  `;

  sheet.innerHTML = content;
  result.hidden = false;
  result.scrollIntoView({behavior: "smooth"});
});

document.getElementById("printBtn").addEventListener("click", function() {
  window.print();
});

document.getElementById("copyBtn").addEventListener("click", async function() {
  try {
    await navigator.clipboard.writeText(sheet.innerText);
    alert("Fiche copiée avec succès !");
  } catch (e) {
    alert("Impossible de copier automatiquement.");
  }
});

