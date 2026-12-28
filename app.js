
const form = document.getElementById("lessonForm");
const result = document.getElementById("result");
const sheet = document.getElementById("sheet");

const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const get = id => document.getElementById(id).value.trim();

  const data = {
    level: get("level"),
    subject: get("subject"),
    activity: get("activity"),
    duration: get("duration"),
    title: get("title"),
    objective: get("objective"),
    sessions: Number(get("sessions")),
    materials: get("materials")
  };

  if (!data.activity || !data.title || !data.objective) {
    alert("Veuillez remplir l'activité, le titre et l'objectif.");
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  const oldText = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.textContent = "L'IA prépare votre fiche...";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const responseData = await response.json();

    if (!response.ok || !responseData.success) {
      throw new Error(responseData.error || "Erreur de génération.");
    }

    const lesson = responseData.lesson;

    let html = `
      <h2>FICHE PÉDAGOGIQUE</h2>

      <div class="meta">
        <p><b>Niveau :</b> ${esc(data.level)}</p>
        <p><b>Discipline :</b> ${esc(data.subject)}</p>
        <p><b>Activité :</b> ${esc(data.activity)}</p>
        <p><b>Titre :</b> ${esc(data.title)}</p>
        <p><b>Durée :</b> ${esc(data.duration)} minutes</p>
        <p><b>Objectif :</b> ${esc(data.objective)}</p>
        <p><b>Matériel :</b> ${esc(data.materials)}</p>
      </div>

      <h3>1. PHASE DÉCOUVERTE : CORPUS</h3>
      <p>${esc(lesson.corpus)}</p>

      <h3>2. QUESTIONS DU MAÎTRE ET RÉPONSES ATTENDUES</h3>

      <table class="sheet-table">
        <thead>
          <tr>
            <th>Questions du maître</th>
            <th>Réponses attendues des élèves</th>
          </tr>
        </thead>
        <tbody>
          ${(lesson.questions || []).map(q => `
            <tr>
              <td>${esc(q.question)}</td>
              <td>${esc(q.reponseAttendue)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h3>3. SYNTHÈSE : JE RETIENS</h3>
      <p>${esc(lesson.traceEcrite)}</p>

      <h3>4. APPLICATION</h3>
      <ol>
        ${(lesson.application || []).map(item =>
          `<li>${esc(item)}</li>`
        ).join("")}
      </ol>

      <h3>5. ÉVALUATION</h3>
      <p>${esc(lesson.evaluation)}</p>

      <h3>6. REMÉDIATION</h3>
      <p>${esc(lesson.remediation)}</p>
    `;

    sheet.innerHTML = html;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth" });

  } catch (error) {
    alert("Erreur : " + error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = oldText;
  }
});

const printBtn = document.getElementById("printBtn");

if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

const copyBtn = document.getElementById("copyBtn");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(sheet.innerText);
      alert("Fiche copiée avec succès !");
    } catch (error) {
      alert("Impossible de copier automatiquement.");
    }
  });
}
