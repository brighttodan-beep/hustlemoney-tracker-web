const tutorialTranslations = {
  en: {
    tutorialEyebrow: "HustleMoney Guide",
    tutorialTitle: "How to use HustleMoney",
    openAppLink: "Open app",
    nav: ["Getting started", "Add income", "Add expense", "Review records", "Export and backup", "Employee and manager", "Accounts and safety"],
    gettingStartedTitle: "Getting started",
    gettingStartedSteps: [
      "Managers register their company and manager account from the sign-in screen.",
      "Employees choose Join as employee and register with the invite code (for example, AB-123-4) shared by their manager.",
      "Employees enter their full name; it is shown with the transactions they submit.",
      "After registering, sign in with your email and password.",
      "Select your business currency from the filter row.",
      "Choose English or Français under Language.",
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
      "Transactions: Read or export entries. Managers can also undo or clear them.",
      "Insights: Review income and expense totals by category, for the selected month or all months.",
      "Month: Filter the records for one month or All months."
    ],
    exportTitle: "Export and back up data",
    exportSteps: [
      "Open the Transactions tab.",
      "Click Export CSV.",
      "Save the downloaded file to a safe folder or cloud storage.",
      "Repeat weekly or monthly for reliable backups."
    ],
    rolesTitle: "Employee and manager access",
    rolesSteps: [
      "Employees can add entries and view shared records.",
      "Employees cannot directly edit or delete saved entries.",
      "Use Request edit or Request delete to ask the manager for a change.",
      "Managers open the Manager tab to approve or reject pending requests.",
      "Managers can edit entries directly, generate employee invite codes, and revoke unused codes.",
      "Anyone with an active invite code can join that company. Share codes only with intended employees.",
      "Each transaction and change request shows the employee name and email to help identify who submitted it."
    ],
    safetyTitle: "Accounts and data safety",
    safetySteps: [
      "Use your own account. Do not share your password with coworkers.",
      "Only the manager role can change or remove saved records.",
      "Data syncs with Firebase for all authorized business accounts.",
      "Clearing browser storage does not remove the cloud records.",
      "Export a CSV before clearing browser data or replacing a device."
    ],
    tutorialFooter: "HustleMoney Tracker – Bright TODAN"
  },
  fr: {
    tutorialEyebrow: "Guide HustleMoney",
    tutorialTitle: "Comment utiliser HustleMoney",
    openAppLink: "Ouvrir l'app",
    nav: ["Premiers pas", "Ajouter revenu", "Ajouter dépense", "Consulter", "Exporter", "Employé et manager", "Comptes et sécurité"],
    gettingStartedTitle: "Premiers pas",
    gettingStartedSteps: [
      "Les managers inscrivent leur entreprise et leur compte depuis l'écran de connexion.",
      "Les employés choisissent Rejoindre comme employé et s'inscrivent avec le code (par exemple AB-123-4) transmis par le manager.",
      "Les employés saisissent leur nom complet, affiché avec les opérations envoyées.",
      "Après l'inscription, connectez-vous avec votre adresse e-mail et votre mot de passe.",
      "Sélectionnez la devise de votre entreprise.",
      "Choisissez English ou Français dans la langue.",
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
      "Opérations : consulter et exporter. Le manager peut aussi annuler ou effacer.",
      "Analyses : revenus et dépenses par catégorie, pour le mois sélectionné ou tous les mois.",
      "Mois : filtrer un mois ou Tous les mois."
    ],
    exportTitle: "Exporter et sauvegarder",
    exportSteps: [
      "Ouvrez l'onglet Opérations.",
      "Cliquez sur Exporter CSV.",
      "Enregistrez le fichier dans un dossier sûr ou dans le cloud.",
      "Faites une sauvegarde chaque semaine ou chaque mois."
    ],
    rolesTitle: "Accès employé et manager",
    rolesSteps: [
      "Les employés peuvent ajouter des opérations et consulter les données partagées.",
      "Les employés ne peuvent pas modifier ou supprimer directement les opérations.",
      "Utilisez Demander une modification ou Demander la suppression.",
      "Le manager ouvre l'onglet Manager pour accepter ou refuser les demandes.",
      "Le manager peut modifier les opérations, générer des codes d'invitation et révoquer les codes inutilisés.",
      "Toute personne ayant un code actif peut rejoindre l'entreprise. Partagez les codes uniquement avec les employés concernés.",
      "Chaque opération et demande affiche le nom et l'adresse e-mail de l'employé qui l'a envoyée."
    ],
    safetyTitle: "Comptes et sécurité des données",
    safetySteps: [
      "Utilisez votre compte personnel et ne partagez pas votre mot de passe.",
      "Seul le rôle manager peut modifier ou supprimer les opérations enregistrées.",
      "Les données sont synchronisées avec Firebase pour tous les comptes autorisés.",
      "Effacer les données du navigateur ne supprime pas les opérations cloud.",
      "Exportez un CSV avant d'effacer le navigateur ou de remplacer l'appareil."
    ],
    tutorialFooter: "HustleMoney Tracker – Bright TODAN"
  }
};

const keys = [
  "gettingStarted", "addIncome", "addExpense",
  "review", "export", "roles", "safety"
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
    roles: "rolesTitle",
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
