const tutorialTranslations = {
  en: {
    tutorialEyebrow: "HustleMoney Guide",
    tutorialTitle: "How to use HustleMoney",
    openAppLink: "Open app",
    nav: ["Getting started", "Add income", "Add expense", "Review records", "Export and backup", "PIN and safety"],
    gettingStartedTitle: "Getting started",
    gettingStartedSteps: [
      "Open the app in a browser and create a 4-digit PIN.",
      "Enter the PIN whenever you return to the app.",
      "Select your business currency from the filter row.",
      "Choose English or Français under Language.",
      "Entries entered with the shared PIN appear on every connected device."
    ],
    addIncomeTitle: "Add an income transaction",
    addIncomeSteps: [
      "Open the Add Entry tab.",
      "Select Income as the type.",
      "Enter the amount received.",
      "Choose Business or the most suitable category.",
      "Add a customer name or invoice number in the Note field.",
      "Select the payment date and click Add Transaction."
    ],
    addExpenseTitle: "Add a business expense",
    addExpenseSteps: [
      "Open the Add Entry tab.",
      "Select Expense as the type.",
      "Enter the amount spent.",
      "Choose a category such as Rent, Food, Transport, or Internet.",
      "Add the supplier or purpose in the Note field.",
      "Select the purchase date and save the transaction."
    ],
    reviewTitle: "Review your business records",
    reviewSteps: [
      "Overview: View total income, total expenses, and balance.",
      "Transactions: Read, export, undo, or clear entries.",
      "Insights: Review expense totals and the category chart.",
      "Month: Filter the records for one month or All months."
    ],
    exportTitle: "Export and back up data",
    exportSteps: [
      "Open the Transactions tab.",
      "Click Export CSV.",
      "Save the downloaded file to a safe folder or cloud storage.",
      "Repeat weekly or monthly for reliable backups."
    ],
    safetyTitle: "PIN and data safety",
    safetySteps: [
      "Keep your PIN private and memorable.",
      "Do not use Clear All unless you intend to delete every record.",
      "Data syncs with Firebase so shared-PIN devices stay in sync.",
      "Clearing browser storage does not remove the cloud records.",
      "Export a CSV before clearing browser data or replacing a device."
    ],
    tutorialFooter: "HustleMoney Tracker – Bright TODAN"
  },
  fr: {
    tutorialEyebrow: "Guide HustleMoney",
    tutorialTitle: "Comment utiliser HustleMoney",
    openAppLink: "Ouvrir l'app",
    nav: ["Premiers pas", "Ajouter revenu", "Ajouter dépense", "Consulter", "Exporter", "PIN et sécurité"],
    gettingStartedTitle: "Premiers pas",
    gettingStartedSteps: [
      "Ouvrez l'application dans un navigateur et créez un PIN à 4 chiffres.",
      "Saisissez le PIN à chaque nouvelle ouverture.",
      "Sélectionnez la devise de votre entreprise.",
      "Choisissez English ou Français dans la langue.",
      "Les opérations enregistrées avec le PIN partagé apparaissent sur tous les appareils connectés."
    ],
    addIncomeTitle: "Ajouter un revenu",
    addIncomeSteps: [
      "Ouvrez l'onglet Ajouter.",
      "Sélectionnez Revenu comme type.",
      "Saisissez le montant reçu.",
      "Choisissez Business ou la catégorie la plus adaptée.",
      "Ajoutez le nom du client ou la facture dans la note.",
      "Sélectionnez la date de paiement puis cliquez sur Ajouter."
    ],
    addExpenseTitle: "Ajouter une dépense",
    addExpenseSteps: [
      "Ouvrez l'onglet Ajouter.",
      "Sélectionnez Dépense comme type.",
      "Saisissez le montant dépensé.",
      "Choisissez Loyer, Nourriture, Transport, Internet ou une autre catégorie.",
      "Ajoutez le fournisseur ou l'objet dans la note.",
      "Sélectionnez la date d'achat puis enregistrer l'opération."
    ],
    reviewTitle: "Consulter les données",
    reviewSteps: [
      "Vue globale : revenus totaux, dépenses totales et solde.",
      "Opérations : consulter, exporter, annuler ou effacer.",
      "Analyses : dépenses par catégorie et graphique.",
      "Mois : filtrer un mois ou Tous les mois."
    ],
    exportTitle: "Exporter et sauvegarder",
    exportSteps: [
      "Ouvrez l'onglet Opérations.",
      "Cliquez sur Exporter CSV.",
      "Enregistrez le fichier dans un dossier sûr ou dans le cloud.",
      "Faites une sauvegarde chaque semaine ou chaque mois."
    ],
    safetyTitle: "PIN et sécurité des données",
    safetySteps: [
      "Gardez votre PIN privé et mémorable.",
      "N'utilisez Tout effacer que si vous voulez supprimer toutes les données.",
      "Les données sont synchronisées avec Firebase entre les appareils utilisant le même PIN.",
      "Effacer les données du navigateur ne supprime pas les opérations cloud.",
      "Exportez un CSV avant d'effacer le navigateur ou de remplacer l'appareil."
    ],
    tutorialFooter: "HustleMoney Tracker – Bright TODAN"
  }
};

const keys = [
  "gettingStarted", "addIncome", "addExpense",
  "review", "export", "safety"
];

function applyTutorialLanguage(language) {
  const copy = tutorialTranslations[language] || tutorialTranslations.en;
  document.documentElement.lang = language;
  document.getElementById("tutorialEyebrow").textContent = copy.tutorialEyebrow;
  document.getElementById("tutorialTitle").textContent = copy.tutorialTitle;
  document.getElementById("openAppLink").textContent = copy.openAppLink;
  document.getElementById("tutorialFooter").textContent = copy.tutorialFooter;
  document.querySelectorAll(".tutorial-nav a").forEach((link, index) => {
    link.textContent = copy.nav[index];
  });

  const titleKeys = {
    gettingStarted: "gettingStartedTitle",
    addIncome: "addIncomeTitle",
    addExpense: "addExpenseTitle",
    review: "reviewTitle",
    export: "exportTitle",
    safety: "safetyTitle"
  };
  keys.forEach((key) => {
    const section = document.querySelector(`[data-key="${titleKeys[key]}"]`);
    if (section) section.textContent = copy[titleKeys[key]];
  });

  keys.forEach((key) => {
    const steps = document.querySelector(`[data-key="${key}Steps"]`);
    const values = copy[`${key}Steps`];
    if (!steps || !values) return;
    steps.innerHTML = "";
    values.forEach((value) => {
      const item = document.createElement("li");
      item.innerHTML = value;
      steps.appendChild(item);
    });
  });
  localStorage.setItem("hustlemoney_lang_v1", language);
}

const languageSelect = document.getElementById("tutorialLanguage");
const savedLanguage = localStorage.getItem("hustlemoney_lang_v1");
languageSelect.value = savedLanguage === "fr" ? "fr" : "en";
applyTutorialLanguage(languageSelect.value);
languageSelect.addEventListener("change", () => applyTutorialLanguage(languageSelect.value));
