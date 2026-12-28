
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Méthode non autorisée."
    });
  }

  try {
    const {
      level,
      subject,
      activity,
      duration,
      title,
      objective,
      sessions,
      materials
    } = req.body || {};

    if (!level || !subject || !activity || !title || !objective) {
      return res.status(400).json({
        error: "Veuillez remplir les informations obligatoires."
      });
    }

    const prompt = `
Tu es un expert en pédagogie de l'enseignement
élémentaire au Sénégal.

Prépare une fiche pédagogique complète.

Niveau : ${level}
Discipline : ${subject}
Activité : ${activity}
Titre : ${title}
Durée : ${duration} minutes
Objectif : ${objective}
Nombre de séances : ${sessions}
Matériel : ${materials}

Produis exclusivement un objet JSON valide
avec les rubriques suivantes :

{
  "corpus": "Texte ou situation de découverte",
  "questions": [
    {
      "question": "Question du maître",
      "reponseAttendue": "Réponse attendue des élèves"
    }
  ],
  "traceEcrite": "Résumé clair et adapté au niveau",
  "application": ["Exercice 1", "Exercice 2"],
  "evaluation": "Tâche d'évaluation",
  "remediation": "Activité de remédiation"
}

Respecte le niveau des élèves.
Prévois au moins 5 questions progressives.
Les réponses attendues doivent être précises.
La trace écrite doit être directement utilisable
dans les cahiers des élèves.
N'invente pas de références officielles.
`;

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-6.3-astra",
          input: prompt,
          max_output_tokens: 3000
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
  console.error("Erreur OpenAI :", response.status, data);

  return res.status(response.status).json({
    error: data.error?.message || `Erreur OpenAI : ${response.status}`
  });
}

    const generatedText = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("");

    const match = generatedText.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("Réponse IA invalide.");
    }

    const lesson = JSON.parse(match[0]);

    return res.status(200).json({
      success: true,
      lesson
    });

  } catch (error) {
    return res.status(500).json({
      error: "Impossible de générer la fiche pédagogique."
    });
  }
};

