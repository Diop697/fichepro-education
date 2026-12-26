const form=document.getElementById("lessonForm");
const result=document.getElementById("result");
const sheet=document.getElementById("sheet");
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
form.addEventListener("submit",e=>{
 e.preventDefault();
 const level=document.getElementById("level").value;
 const subject=document.getElementById("subject").value;
 const activity=document.getElementById("activity").value||subject;
 const duration=document.getElementById("duration").value;
 const title=document.getElementById("title").value;
 const objective=document.getElementById("objective").value;
 const sessions=Number(document.getElementById("sessions").value);
 const materials=document.getElementById("materials").value||"Tableau, craie, ardoises et cahiers";
 const rows=[
 ["Révision","Rappelle les notions déjà étudiées et vérifie les prérequis.","Rappellent les notions et répondent aux questions."],
 ["Mise en situation","Présente une situation concrète en lien avec la leçon et pose des questions.","Observent, écoutent et proposent des réponses."],
 ["Recherche / Découverte","Présente le support, guide l'observation et demande de relever les informations importantes.","Observent le support, lisent, échangent et relèvent les informations."],
 ["Analyse / Réflexion","Pose des questions pour amener les élèves à découvrir la notion.","Répondent, comparent et expliquent leurs démarches."],
 ["Institutionnalisation","Fait formuler la règle ou la notion puis la fait noter.","Formulent la règle, répondent et recopient la trace écrite."],
 ["Application","Propose des exercices progressifs et accompagne les élèves.","Réalisent les exercices individuellement ou en groupe."],
 ["Évaluation","Propose une tâche individuelle pour vérifier l'atteinte de l'objectif.","Réalisent la tâche et justifient leurs réponses."]
 ];
 let body="";
 for(let n=1;n<=sessions;n++){
  body+=`<h3>Séance ${n}</h3><table class="sheet-table"><thead><tr><th>Étapes</th><th>Activités du maître</th><th>Activités des élèves</th></tr></thead><tbody>`;
  rows.forEach(r=>body+=`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`);
  body+="</tbody></table>";
 }
 sheet.innerHTML=`<h2 class="sheet-title">FICHE PÉDAGOGIQUE</h2>
 <div class="meta"><p><b>Discipline :</b> ${esc(subject)}</p><p><b>Activité :</b> ${esc(activity)}</p><p><b>Niveau :</b> ${esc(level)}</p><p><b>Durée :</b> ${esc(duration)} minutes par séance</p><p><b>Titre :</b> ${esc(title)}</p><p><b>Matériel :</b> ${esc(materials)}</p></div>
 <h3>Objectif d’apprentissage</h3><p>${esc(objective)}</p>${body}
 <h3>Trace écrite / Je retiens</h3><p>À compléter avec la règle et les exemples validés pour cette leçon.</p>
 <h3>Remédiation</h3><p>Reprendre la notion avec les élèves en difficulté à partir d'exemples simples et d'exercices adaptés.</p>`;
 result.hidden=false;
 result.scrollIntoView({behavior:"smooth"});
});
document.getElementById("printBtn").addEventListener("click",()=>window.print());
document.getElementById("copyBtn").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText(sheet.innerText);alert("Fiche copiée.");}
 catch(e){alert("La copie automatique n'est pas disponible. Utilisez Imprimer / PDF.");}
});
