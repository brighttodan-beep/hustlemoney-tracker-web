import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  createUserWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  onSnapshot,
  writeBatch,
  getDocs,
  deleteDoc,
  updateDoc,
  runTransaction
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const KEYS = {
  transactions: "hustlemoney_transactions_v1",
  currency: "hustlemoney_currency_v1",
  language: "hustlemoney_lang_v1"
};

const translations = {
  en: {
    heroBadge: "💰 Track your cashflow • Web & PC",
    heroSub: "Simple income & expense tracker for students, hustlers and small business owners.",
    heroFeat1Title: "📊 Clear overview", heroFeat1Text: "See total income, expenses and balance at a glance.",
    heroFeat2Title: "📱 Works on phone", heroFeat2Text: "Open in your browser or install it on your home screen.",
    heroFeat3Title: "🌍 Multi-currency", heroFeat3Text: "USD, CFA, GHS, NGN, EUR and more to come.",
    heroFeat4Title: "📥 Export to Excel", heroFeat4Text: "Download a CSV file with all your data.",
    heroCtaPrimary: "🚀 Open the tracker", heroCtaSecondary: "How to use",
    currencyLabel: "Currency:", monthLabel: "Month:", languageLabel: "Language:",
    totalIncomeLabel: "Total Income", totalExpenseLabel: "Total Expense", balanceLabel: "Balance",
    typeLabel: "Type", amountLabel: "Amount", categoryLabel: "Category", noteLabel: "Note (optional)", dateLabel: "Date",
    addTransactionButton: "Add Transaction", undoLastButton: "Undo Last", exportCsvButton: "Export CSV", clearAllButton: "Clear All",
    signOutButton: "Sign out", managerTab: "Manager", inviteTitle: "Invite employees",
    generateInviteButton: "Generate invite code", copyInviteButton: "Copy",
    recordingAs: "Recording as",
    approvalsTitle: "Edit requests awaiting approval",
    editEntryButton: "Edit", requestEditButton: "Request edit", requestDeleteButton: "Request delete",
    saveChangesButton: "Save changes", submitEditRequestButton: "Submit edit request", cancelEditButton: "Cancel edit",
    approveButton: "Approve", rejectButton: "Reject", noPendingRequests: "No requests are waiting for approval.",
    enteredBy: "Entered by", requestedBy: "Requested by",
    transactionsTitle: "Transactions", incomeInsightTitle: "Income by Category",
    incomeChartNote: "Income totals by category for the selected month. “All” includes every month.",
    spendingTitle: "Expenses by Category",
    chartNote: "Expense totals by category for the selected month. “All” includes every month.",
    incomeTableHeaderCategory: "Category", incomeTableHeaderAmount: "Amount", incomeTableHeaderPercent: "% of income",
    expenseTableHeaderCategory: "Category", expenseTableHeaderAmount: "Amount", expenseTableHeaderPercent: "% of expenses",
    noIncomeData: "No income data for this period.", noExpenseData: "No expense data for this period.", noDate: "no date",
    alertEnterAmount: "Please enter an amount.", alertValidPositive: "Please enter a valid positive number.",
    alertNoUndo: "No transactions to undo.", alertConfirmClear: "Are you sure you want to delete ALL transactions?",
    alertNoDataExport: "No data to export.", lastUndonePrefix: "Last transaction undone:",
    footerText: "Business records sync securely between authorized accounts.<br>HustleMoney Tracker – Bright TODAN.",
    catGeneral: "General", catFood: "Food", catTransport: "Transport", catInternet: "Internet",
    catRent: "Rent", catBusiness: "Business", catUSC: "USC", catCampusFrance: "Campus France",
    catSavings: "Savings", catOther: "Other / Custom"
  },
  fr: {
    heroBadge: "💰 Suis tes finances • Web & PC",
    heroSub: "Un suivi simple de tes revenus et dépenses pour étudiants, entrepreneurs et petits business.",
    heroFeat1Title: "📊 Vue claire", heroFeat1Text: "Vois rapidement tes revenus, dépenses et ton solde.",
    heroFeat2Title: "📱 Fonctionne sur téléphone", heroFeat2Text: "Ouvre dans ton navigateur ou installe-le sur ton écran d'accueil.",
    heroFeat3Title: "🌍 Multi-devises", heroFeat3Text: "USD, CFA, GHS, NGN, EUR et d'autres à venir.",
    heroFeat4Title: "📥 Export vers Excel", heroFeat4Text: "Télécharge un fichier CSV avec toutes tes données.",
    heroCtaPrimary: "🚀 Ouvrir le tracker", heroCtaSecondary: "Comment utiliser",
    currencyLabel: "Devise :", monthLabel: "Mois :", languageLabel: "Langue :",
    totalIncomeLabel: "Revenus totaux", totalExpenseLabel: "Dépenses totales", balanceLabel: "Solde",
    typeLabel: "Type", amountLabel: "Montant", categoryLabel: "Catégorie", noteLabel: "Note (optionnel)", dateLabel: "Date",
    addTransactionButton: "Ajouter l'opération", undoLastButton: "Annuler la dernière", exportCsvButton: "Exporter CSV", clearAllButton: "Tout effacer",
    signOutButton: "Déconnexion", managerTab: "Manager", inviteTitle: "Inviter des employés",
    generateInviteButton: "Générer un code d'invitation", copyInviteButton: "Copier",
    recordingAs: "Enregistré par",
    approvalsTitle: "Demandes de modification à approuver",
    editEntryButton: "Modifier", requestEditButton: "Demander modification", requestDeleteButton: "Demander suppression",
    saveChangesButton: "Enregistrer", submitEditRequestButton: "Envoyer la demande", cancelEditButton: "Annuler",
    approveButton: "Accepter", rejectButton: "Refuser", noPendingRequests: "Aucune demande en attente.",
    enteredBy: "Saisi par", requestedBy: "Demandé par",
    transactionsTitle: "Opérations", incomeInsightTitle: "Revenus par catégorie",
    incomeChartNote: "Total des revenus par catégorie pour le mois sélectionné. « Tous » inclut tous les mois.",
    spendingTitle: "Dépenses par catégorie",
    chartNote: "Total des dépenses par catégorie pour le mois sélectionné. « Tous » inclut tous les mois.",
    incomeTableHeaderCategory: "Catégorie", incomeTableHeaderAmount: "Montant", incomeTableHeaderPercent: "% des revenus",
    expenseTableHeaderCategory: "Catégorie", expenseTableHeaderAmount: "Montant", expenseTableHeaderPercent: "% des dépenses",
    noIncomeData: "Aucun revenu pour cette période.", noExpenseData: "Aucune dépense pour cette période.", noDate: "sans date",
    alertEnterAmount: "Veuillez saisir un montant.", alertValidPositive: "Veuillez saisir un nombre positif valide.",
    alertNoUndo: "Aucune opération à annuler.", alertConfirmClear: "Voulez-vous supprimer TOUTES les opérations ?",
    alertNoDataExport: "Aucune donnée à exporter.", lastUndonePrefix: "Dernière opération annulée :",
    footerText: "Les données sont synchronisées entre les comptes autorisés.<br>HustleMoney Tracker – Bright TODAN.",
    catGeneral: "Général", catFood: "Nourriture", catTransport: "Transport", catInternet: "Internet",
    catRent: "Loyer", catBusiness: "Business", catUSC: "USC", catCampusFrance: "Campus France",
    catSavings: "Épargne", catOther: "Autre / Perso"
  }
};

let transactions = [];
let currency = "USD";
let currentLang = "en";
const categoryCharts = { income: null, expense: null };
let appInitialized = false;
let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;
let syncStarted = false;
let currentUser = null;
let userRole = null;
let currentDisplayName = "";
let businessId = null;
let editingTransactionId = null;
let editingAsRequest = false;
let requestUnsubscribe = null;
let editRequests = [];
let inviteUnsubscribe = null;
const LEGACY_BUSINESS_ID = "main";

const $ = (id) => document.getElementById(id);
const t = (key) => translations[currentLang]?.[key] || key;

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function currencySymbol() {
  return { USD: "$", CFA: "Fr", GHS: "₵", NGN: "₦", EUR: "€" }[currency] || "";
}

function formatNumber(value) {
  return Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function normalizeTransactions(list) {
  return list.map((tx) => ({
    id: tx.id || tx.transactionId || createTransactionId(),
    type: tx.type,
    amount: Number(tx.amount),
    label: tx.label || "",
    date: tx.date || "",
    time: tx.time || "",
    category: tx.category || "Uncategorized",
    createdAt: tx.createdAt || "",
    updatedAt: tx.updatedAt || "",
    createdBy: tx.createdBy || "",
    createdByName: tx.createdByName || "",
    createdByEmail: tx.createdByEmail || "",
    updatedBy: tx.updatedBy || "",
    updatedByName: tx.updatedByName || ""
  }));
}

function createTransactionId() {
  return globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID()
    : `tx-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function hashInviteCode(code) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function initFirebase() {
  if (!firebaseApp) {
    firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    firebaseAuth = getAuth(firebaseApp);
    firebaseDb = getFirestore(firebaseApp);
    await setPersistence(firebaseAuth, browserLocalPersistence);
  }
  return firebaseDb;
}

function businessDocument(tenantId = businessId) {
  return doc(firebaseDb, "hustlemoney", tenantId);
}

function memberDocument(uid = currentUser.uid, tenantId = businessId) {
  return doc(firebaseDb, "hustlemoney", tenantId, "members", uid);
}

function userProfileDocument(uid = currentUser.uid) {
  return doc(firebaseDb, "hustlemoneyUsers", uid);
}

function transactionsCollection() {
  return collection(firebaseDb, "hustlemoney", businessId, "transactions");
}

function requestsCollection() {
  return collection(firebaseDb, "hustlemoney", businessId, "editRequests");
}

function inviteCodesCollection(tenantId = businessId) {
  return collection(firebaseDb, "hustlemoney", tenantId, "joinCodes");
}

function inviteCodeDocument(codeHash, tenantId = businessId) {
  return doc(inviteCodesCollection(tenantId), codeHash);
}

function inviteCodeIndexDocument(codeHash) {
  return doc(firebaseDb, "hustlemoneyJoinCodes", codeHash);
}

function generateReadableInviteCode() {
  function randomCharacters(alphabet, length) {
    const characters = [];
    const cutoff = 256 - (256 % alphabet.length);
    while (characters.length < length) {
      const bytes = crypto.getRandomValues(new Uint8Array(length));
      bytes.forEach((byte) => {
        if (byte < cutoff && characters.length < length) {
          characters.push(alphabet[byte % alphabet.length]);
        }
      });
    }
    return characters.join("");
  }

  const letters = randomCharacters("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 2);
  const digits = randomCharacters("0123456789", 4);
  return `${letters}-${digits.slice(0, 3)}-${digits.slice(3)}`;
}

function isValidEmployeeName(name) {
  return typeof name === "string" && name.trim().length >= 2 && name.trim().length <= 80;
}

function actorLabel(name, email, uid) {
  if (name && email && name.toLowerCase() !== email.toLowerCase()) return `${name} (${email})`;
  return name || email || uid || "Unknown";
}

function loadData() {
  try {
    const storageKey = businessId === LEGACY_BUSINESS_ID
      ? KEYS.transactions
      : `${KEYS.transactions}_${businessId}`;
    transactions = normalizeTransactions(JSON.parse(localStorage.getItem(storageKey) || "[]"));
  } catch {
    transactions = [];
  }
  currency = localStorage.getItem(KEYS.currency) || "USD";
  currentLang = ["en", "fr"].includes(localStorage.getItem(KEYS.language)) ? localStorage.getItem(KEYS.language) : "en";
  $("currency").value = currency;
  $("langSelect").value = currentLang;
}

function saveTransactions() {
  const storageKey = businessId === LEGACY_BUSINESS_ID
    ? KEYS.transactions
    : `${KEYS.transactions}_${businessId}`;
  localStorage.setItem(storageKey, JSON.stringify(transactions));
}

async function startCloudSync() {
  if (syncStarted) return;
  syncStarted = true;
  if (!firebaseAuth.currentUser || !userRole) throw new Error("A signed-in business member is required.");
  onSnapshot(transactionsCollection(), (snapshot) => {
    transactions = normalizeTransactions(snapshot.docs.map((item) => ({
      ...item.data(),
      id: item.id
    })).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt))));
    saveTransactions();
    render();
  }, (error) => {
    console.error("Cloud sync failed:", error);
  });
  if (userRole === "manager") {
    requestUnsubscribe = onSnapshot(requestsCollection(), (snapshot) => {
      editRequests = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
      renderApprovalRequests(editRequests);
    }, (error) => console.error("Could not load edit requests:", error));
    inviteUnsubscribe = onSnapshot(inviteCodesCollection(), (snapshot) => {
      renderInviteCodes(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    }, (error) => console.error("Could not load company invites:", error));
  }
}

async function saveCloudTransaction(tx) {
  await setDoc(doc(transactionsCollection(), tx.id), tx);
}

async function deleteCloudTransaction(txId) {
  await deleteDoc(doc(transactionsCollection(), txId));
}

async function deleteDocumentsInBatches(documents) {
  for (let index = 0; index < documents.length; index += 450) {
    const batch = writeBatch(firebaseDb);
    documents.slice(index, index + 450).forEach((item) => batch.delete(item.ref));
    await batch.commit();
  }
}

async function clearCloudTransactions() {
  const snapshot = await getDocs(transactionsCollection());
  await deleteDocumentsInBatches(snapshot.docs);
}

async function clearCloudRequests() {
  const snapshot = await getDocs(requestsCollection());
  await deleteDocumentsInBatches(snapshot.docs);
}

function passesMonthFilter(tx) {
  const month = $("monthFilter").value;
  if (month === "all" || !tx.date) return true;
  const date = new Date(`${tx.date}T00:00:00`);
  return !Number.isNaN(date.getTime()) && String(date.getMonth() + 1) === month;
}

function applyTranslations() {
  const ids = ["heroBadge","heroSub","heroFeat1Title","heroFeat1Text","heroFeat2Title","heroFeat2Text","heroFeat3Title","heroFeat3Text","heroFeat4Title","heroFeat4Text","heroCtaPrimary","heroCtaSecondary","currencyLabel","monthLabel","languageLabel","totalIncomeLabel","totalExpenseLabel","balanceLabel","typeLabel","amountLabel","categoryLabel","noteLabel","dateLabel","transactionsTitle","incomeInsightTitle","incomeChartNote","incomeTableHeaderCategory","incomeTableHeaderAmount","incomeTableHeaderPercent","spendingTitle","chartNote","expenseTableHeaderCategory","expenseTableHeaderAmount","expenseTableHeaderPercent"];
  ids.forEach((id) => { if ($(id)) $(id).textContent = t(id); });
  $("addBtn").textContent = editingTransactionId
    ? t(editingAsRequest ? "submitEditRequestButton" : "saveChangesButton")
    : t("addTransactionButton");
  $("undoBtn").textContent = t("undoLastButton");
  $("exportBtn").textContent = t("exportCsvButton");
  $("clearBtn").textContent = t("clearAllButton");
  $("signOutBtn").textContent = t("signOutButton");
  $("managerTabLabel").textContent = t("managerTab");
  $("inviteTitle").textContent = t("inviteTitle");
  $("createInviteBtn").textContent = t("generateInviteButton");
  $("copyInviteBtn").textContent = t("copyInviteButton");
  $("approvalsTitle").textContent = t("approvalsTitle");
  $("cancelEditBtn").textContent = t("cancelEditButton");
  $("footerText").innerHTML = t("footerText");

  const categoryKeys = { General: "catGeneral", Food: "catFood", Transport: "catTransport", Internet: "catInternet", Rent: "catRent", Business: "catBusiness", USC: "catUSC", "Campus France": "catCampusFrance", Savings: "catSavings", Other: "catOther" };
  [...$("category").options].forEach((option) => { option.textContent = t(categoryKeys[option.value]); });
}

function categoryTotalsByType(list, type) {
  return list.reduce((totals, tx) => {
    if (tx.type === type) {
      const category = tx.category || "Uncategorized";
      totals[category] = (totals[category] || 0) + Math.abs(tx.amount);
    }
    return totals;
  }, {});
}

function renderCategoryTotals(totals, type) {
  const body = $(type === "income" ? "incomeCategoryTotalsBody" : "expenseCategoryTotalsBody");
  body.innerHTML = "";
  const entries = Object.entries(totals).filter(([, value]) => value > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 3;
    cell.textContent = t(type === "income" ? "noIncomeData" : "noExpenseData");
    cell.style.color = "#64748b";
    row.appendChild(cell);
    body.appendChild(row);
    return;
  }
  const grandTotal = entries.reduce((sum, [, value]) => sum + value, 0);
  entries.forEach(([category, amount]) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td></td><td class="amount"></td><td class="percent"></td>`;
    row.children[0].textContent = category;
    row.children[1].textContent = `${currencySymbol()} ${formatNumber(amount)}`;
    row.children[2].textContent = `${grandTotal ? (amount / grandTotal * 100).toFixed(1) : "0.0"}%`;
    body.appendChild(row);
  });
}

function updateCategoryChart(type, list) {
  const totals = categoryTotalsByType(list, type);
  const labels = Object.keys(totals).filter((key) => totals[key] > 0);
  const data = labels.map((key) => totals[key]);
  const canvas = $(`${type}CategoryChart`);
  const ctx = canvas.getContext("2d");
  let chart = categoryCharts[type];

  if (!labels.length) {
    if (chart) { chart.destroy(); categoryCharts[type] = null; }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    renderCategoryTotals({}, type);
    return;
  }

  const colors = ["#22c55e","#3b82f6","#f97316","#e11d48","#a855f7","#14b8a6","#facc15","#4b5563","#ec4899","#10b981"];
  if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.data.datasets[0].backgroundColor = labels.map((_, i) => colors[i % colors.length]);
    chart.update();
  } else {
    chart = new Chart(ctx, {
      type: "pie",
      data: { labels, datasets: [{ data, backgroundColor: labels.map((_, i) => colors[i % colors.length]) }] },
      options: { plugins: { legend: { position: "bottom", labels: { color: "#475569", font: { size: 13 } } } } }
    });
    categoryCharts[type] = chart;
  }
  renderCategoryTotals(totals, type);
}

function render() {
  const filtered = transactions.filter(passesMonthFilter);
  let income = 0;
  let expense = 0;
  $("txList").innerHTML = "";

  filtered.forEach((tx) => {
    if (tx.type === "income") income += tx.amount;
    if (tx.type === "expense") expense += tx.amount;
    const row = document.createElement("div");
    row.className = "tx-item";
    row.innerHTML = `<div class="tx-left"><div class="tx-type"></div><div class="tx-label"></div><div class="tx-meta"></div></div><div class="tx-actions"><strong class="tx-value"></strong><button type="button" class="secondary small tx-action"></button><button type="button" class="danger small tx-delete-request" hidden>Request delete</button></div>`;
    row.querySelector(".tx-type").textContent = tx.type === "income" ? "INCOME" : "EXPENSE";
    row.querySelector(".tx-label").textContent = `${tx.category || "Uncategorized"}${tx.label ? " – " + tx.label : ""}`;
    const enteredBy = actorLabel(tx.createdByName, tx.createdByEmail, tx.createdBy);
    row.querySelector(".tx-meta").textContent =
      `${tx.date || t("noDate")}${tx.time ? " · " + tx.time : ""} · ${t("enteredBy")} ${enteredBy}` +
      (tx.updatedByName ? ` · Edited by ${tx.updatedByName}` : "");
    const amount = row.querySelector(".tx-value");
    amount.className = tx.type === "income" ? "tx-amount-income" : "tx-amount-expense";
    amount.textContent = `${tx.type === "income" ? "+" : "-"} ${currencySymbol()} ${formatNumber(tx.amount)}`;
    const action = row.querySelector(".tx-action");
    action.dataset.id = tx.id;
    row.querySelector(".tx-delete-request").dataset.id = tx.id;
    if (userRole === "manager") {
      action.textContent = t("editEntryButton");
      action.dataset.action = "edit";
    } else {
      action.textContent = t("requestEditButton");
      action.dataset.action = "request";
      const deleteRequest = row.querySelector(".tx-delete-request");
      deleteRequest.textContent = t("requestDeleteButton");
      deleteRequest.hidden = false;
    }
    $("txList").appendChild(row);
  });

  $("totalIncome").textContent = `${currencySymbol()} ${formatNumber(income)}`;
  $("totalExpense").textContent = `${currencySymbol()} ${formatNumber(expense)}`;
  $("balance").textContent = `${currencySymbol()} ${formatNumber(income - expense)}`;
  $("entryAuthor").textContent = `${t("recordingAs")}: ${actorLabel(currentDisplayName, currentUser?.email, currentUser?.uid)}`;
  $("undoBtn").hidden = userRole !== "manager";
  $("clearBtn").hidden = userRole !== "manager";
  updateCategoryChart("income", filtered);
  updateCategoryChart("expense", filtered);
  if (userRole === "manager") renderApprovalRequests(editRequests);
}

async function addTransaction(event) {
  event.preventDefault();
  const amount = Number($("amount").value);
  if (!$("amount").value.trim()) { alert(t("alertEnterAmount")); return; }
  if (!Number.isFinite(amount) || amount <= 0) { alert(t("alertValidPositive")); return; }

  const entry = {
    type: $("type").value,
    amount,
    label: $("label").value.trim(),
    category: $("category").value,
    date: $("date").value || todayISO(),
    time: nowTime(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: firebaseAuth?.currentUser?.uid || "",
    createdByName: currentDisplayName,
    createdByEmail: currentUser?.email || ""
  };

  let editRequestSent = false;
  const submitButton = $("addBtn");
  submitButton.disabled = true;
  try {
    if (editingTransactionId) {
      if (userRole === "manager" && !editingAsRequest) {
        await updateDoc(doc(transactionsCollection(), editingTransactionId), {
          type: entry.type,
          amount: entry.amount,
          label: entry.label,
          category: entry.category,
          date: entry.date,
          updatedAt: entry.updatedAt,
          updatedBy: currentUser.uid,
          updatedByName: currentDisplayName
        });
      } else {
        await setDoc(doc(requestsCollection(), createTransactionId()), {
          transactionId: editingTransactionId,
          proposed: { type: entry.type, amount: entry.amount, category: entry.category, label: entry.label, date: entry.date },
          requestedBy: currentUser.uid,
          requestedByEmail: currentUser.email || "",
          requestedByName: currentDisplayName,
          status: "pending",
          createdAt: new Date().toISOString()
        });
        editRequestSent = true;
      }
    } else {
      entry.id = createTransactionId();
      entry.createdBy = currentUser.uid;
      await saveCloudTransaction(entry);
    }
  } catch (error) {
    console.error("Could not save transaction:", error);
    alert(error.code === "permission-denied"
      ? "The request was not accepted. Ask the manager to check the app's Firestore rules."
      : "Could not save this transaction. Check your connection and try again.");
    return;
  } finally {
    submitButton.disabled = false;
  }
  resetTransactionForm();
  if (editRequestSent) alert("Your edit request was sent to the manager and is awaiting approval.");
}

function resetTransactionForm() {
  editingTransactionId = null;
  editingAsRequest = false;
  $("transactionForm").reset();
  $("date").value = todayISO();
  $("addBtn").textContent = t("addTransactionButton");
  $("cancelEditBtn").hidden = true;
}

function startTransactionEdit(transactionId, requestApproval) {
  const tx = transactions.find((item) => item.id === transactionId);
  if (!tx) return;
  editingTransactionId = transactionId;
  editingAsRequest = requestApproval;
  $("type").value = tx.type;
  $("amount").value = tx.amount;
  $("category").value = tx.category;
  $("label").value = tx.label;
  $("date").value = tx.date || todayISO();
  $("addBtn").textContent = requestApproval ? t("submitEditRequestButton") : t("saveChangesButton");
  $("cancelEditBtn").hidden = false;
  switchTab("add");
}

async function onTransactionAction(event) {
  const button = event.target.closest(".tx-action");
  if (!button) return;
  if (button.dataset.action === "edit" && userRole === "manager") {
    startTransactionEdit(button.dataset.id, false);
  } else if (button.dataset.action === "request" && userRole === "employee") {
    startTransactionEdit(button.dataset.id, true);
  }
}

async function requestTransactionDeletion(event) {
  const button = event.target.closest(".tx-delete-request");
  if (!button || userRole !== "employee") return;
  const tx = transactions.find((item) => item.id === button.dataset.id);
  if (!tx || !confirm("Send a request to delete this entry? The entry remains until a manager approves.")) return;
  try {
    await setDoc(doc(requestsCollection(), createTransactionId()), {
      transactionId: tx.id,
      operation: "delete",
      requestedBy: currentUser.uid,
      requestedByEmail: currentUser.email || "",
      requestedByName: currentDisplayName,
      status: "pending",
      createdAt: new Date().toISOString()
    });
    alert("Your delete request was sent to the manager.");
  } catch (error) {
    console.error("Could not send delete request:", error);
    alert("Could not send the request. Check your connection and try again.");
  }
}

function renderApprovalRequests(requests) {
  const list = $("approvalList");
  list.innerHTML = "";
  const pending = requests.filter((request) => request.status === "pending");
  $("pendingCount").textContent = pending.length ? `(${pending.length})` : "";
  if (!pending.length) {
    const empty = document.createElement("p");
    empty.className = "chart-note";
    empty.textContent = t("noPendingRequests");
    list.appendChild(empty);
    return;
  }

  pending.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  pending.forEach((request) => {
    const card = document.createElement("article");
    card.className = "approval-request";
    const summary = document.createElement("p");
    const tx = transactions.find((item) => item.id === request.transactionId);
    const currentEntry = tx
      ? `${tx.type} ${currencySymbol()} ${formatNumber(tx.amount)} · ${tx.category} · ${tx.date || t("noDate")}${tx.label ? ` · ${tx.label}` : ""}`
      : "Entry not found";
    const proposedEntry = request.operation === "delete"
      ? "Delete this entry"
      : `${request.proposed?.type} ${currencySymbol()} ${formatNumber(request.proposed?.amount)} · ${request.proposed?.category} · ${request.proposed?.date}${request.proposed?.label ? ` · ${request.proposed.label}` : ""}`;
    const enteredBy = tx ? actorLabel(tx.createdByName, tx.createdByEmail, tx.createdBy) : "Unknown";
    summary.textContent = `${t("requestedBy")} ${actorLabel(request.requestedByName, request.requestedByEmail, request.requestedBy)} — Entry recorded by ${enteredBy}. Current: ${currentEntry}. Requested: ${proposedEntry}.`;
    const controls = document.createElement("div");
    controls.className = "btn-row compact";
    ["approve", "reject"].forEach((decision) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = decision === "approve" ? "small" : "danger small";
      button.textContent = decision === "approve" ? t("approveButton") : t("rejectButton");
      button.dataset.requestId = request.id;
      button.dataset.decision = decision;
      controls.appendChild(button);
    });
    card.append(summary, controls);
    list.appendChild(card);
  });
}

async function decideEditRequest(event) {
  const button = event.target.closest("[data-request-id][data-decision]");
  if (!button || userRole !== "manager") return;
  const requestId = button.dataset.requestId;
  const decision = button.dataset.decision;
  try {
    const requestRef = doc(requestsCollection(), requestId);
    const requestSnapshot = await getDoc(requestRef);
    if (!requestSnapshot.exists() || requestSnapshot.data().status !== "pending") {
      throw new Error("This request is no longer pending.");
    }
    const request = requestSnapshot.data();
    const batch = writeBatch(firebaseDb);
    if (decision === "approve") {
      const transactionRef = doc(transactionsCollection(), request.transactionId);
      if (request.operation === "delete") {
        batch.delete(transactionRef);
      } else {
        batch.update(transactionRef, {
          ...request.proposed,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser.uid,
          updatedByName: currentDisplayName
        });
      }
    }
    batch.update(requestRef, {
      status: decision === "approve" ? "approved" : "rejected",
      reviewedBy: currentUser.uid,
      reviewedAt: new Date().toISOString()
    });
    await batch.commit();
  } catch (error) {
    console.error("Could not process edit request:", error);
    alert("Could not process this request. Refresh and try again.");
  }
}

async function createInviteCode() {
  if (userRole !== "manager") return;
  try {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const code = generateReadableInviteCode();
      const codeHash = await hashInviteCode(code);
      const indexRef = inviteCodeIndexDocument(codeHash);
      const companyRef = inviteCodeDocument(codeHash);
      try {
        await runTransaction(firebaseDb, async (transaction) => {
          const indexSnapshot = await transaction.get(indexRef);
          const companySnapshot = await transaction.get(companyRef);
          if (indexSnapshot.exists() || companySnapshot.exists()) {
            throw Object.assign(new Error("Invite code collision"), { code: "invite/code-collision" });
          }
          const createdAt = new Date().toISOString();
          transaction.set(indexRef, {
            businessId,
            active: true,
            createdBy: currentUser.uid,
            createdAt
          });
          transaction.set(companyRef, {
            active: true,
            createdBy: currentUser.uid,
            createdAt,
            codeFormat: "readable"
          });
        });
        $("inviteCodeValue").value = code;
        $("inviteOutput").hidden = false;
        $("inviteMessage").textContent = "Copy and share this code privately. It will not be shown again.";
        return;
      } catch (error) {
        if (error.code !== "invite/code-collision") throw error;
      }
    }
    throw new Error("Could not allocate a unique invite code.");
  } catch (error) {
    console.error("Could not create company invite:", error);
    $("inviteMessage").textContent = "Could not create an invite code. Check your connection and try again.";
  }
}

function renderInviteCodes(invites) {
  const list = $("inviteList");
  list.innerHTML = "";
  if (!invites.length) {
    list.textContent = "No invite codes have been created.";
    return;
  }
  invites.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  invites.forEach((invite) => {
    const item = document.createElement("div");
    item.className = "invite-row";
    const status = document.createElement("span");
    status.textContent = `${invite.active ? "Active" : "Revoked"} invite · ${new Date(invite.createdAt).toLocaleDateString()}`;
    item.appendChild(status);
    if (invite.active) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "danger small";
      button.textContent = "Revoke";
      button.dataset.inviteHash = invite.id;
      button.dataset.codeFormat = invite.codeFormat || "legacy";
      item.appendChild(button);
    }
    list.appendChild(item);
  });
}

async function revokeInviteCode(event) {
  const button = event.target.closest("[data-invite-hash]");
  if (!button || userRole !== "manager") return;
  if (!confirm("Revoke this invite code? Employees who have not joined with it will no longer be able to use it.")) return;
  try {
    const revokedAt = new Date().toISOString();
    const batch = writeBatch(firebaseDb);
    batch.update(inviteCodeDocument(button.dataset.inviteHash), {
      active: false,
      revokedAt
    });
    if (button.dataset.codeFormat === "readable") {
      batch.update(inviteCodeIndexDocument(button.dataset.inviteHash), {
        active: false,
        revokedAt
      });
    }
    await batch.commit();
  } catch (error) {
    console.error("Could not revoke company invite:", error);
    alert("Could not revoke this invite. Refresh and try again.");
  }
}

async function copyInviteCode() {
  try {
    await navigator.clipboard.writeText($("inviteCodeValue").value);
    $("inviteMessage").textContent = "Invite code copied.";
  } catch (error) {
    console.error("Could not copy invite code:", error);
    $("inviteCodeValue").select();
    $("inviteMessage").textContent = "Copy the selected invite code.";
  }
}

async function undoLast() {
  if (userRole !== "manager") return;
  if (!transactions.length) { alert(t("alertNoUndo")); return; }
  const last = transactions[transactions.length - 1];
  if (last.id) {
    try {
      await deleteCloudTransaction(last.id);
    } catch (error) {
      console.error("Could not sync undo:", error);
      alert("Could not remove the entry from shared data.");
      return;
    }
  }
  transactions.pop();
  saveTransactions();
  render();
  alert(`${t("lastUndonePrefix")} ${last.type} - ${currencySymbol()} ${formatNumber(last.amount)} (${last.category || "Uncategorized"}${last.label ? " – " + last.label : ""})`);
}

async function clearAll() {
  if (userRole !== "manager") return;
  if (!confirm(t("alertConfirmClear"))) return;
  try {
    await Promise.all([clearCloudTransactions(), clearCloudRequests()]);
    transactions = [];
    saveTransactions();
    render();
  } catch (error) {
    console.error("Could not sync clear:", error);
    alert("Could not clear shared records. Refresh and try again.");
  }
}

function exportCSV() {
  if (!transactions.length) { alert(t("alertNoDataExport")); return; }
  const header = ["type", "amount", "category", "label", "date", "time", "currency", "createdBy", "createdByName", "createdByEmail", "updatedBy", "updatedByName", "updatedAt"];
  const rows = transactions.map((tx) => [
    tx.type, tx.amount, tx.category || "", tx.label || "", tx.date || "", tx.time || "",
    currency, tx.createdBy || "", tx.createdByName || "", tx.createdByEmail || "", tx.updatedBy || "", tx.updatedByName || "", tx.updatedAt || ""
  ]);
  const csv = [header, ...rows].map((row) =>
    row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(",")
  ).join("\r\n");

  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "records_web.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch((error) => console.error("Service worker registration failed:", error));
  }
}

function setRegistrationView(view = "login") {
  const isLogin = view === "login";
  $("authForm").hidden = !isLogin;
  $("registrationChoices").hidden = !isLogin;
  $("companySignupForm").hidden = view !== "company";
  $("employeeSignupForm").hidden = view !== "employee";
  $("employeeNameSetupForm").hidden = view !== "name";
}

function showAuthScreen(message = "", view = "login") {
  $("lockScreen").style.display = "flex";
  $("lockMessage").textContent = message;
  $("authPassword").value = "";
  setRegistrationView(view);
}

async function openUserSession(user) {
  currentUser = user;
  const profileRef = userProfileDocument(user.uid);
  const profileSnapshot = await getDoc(profileRef);
  let profile = profileSnapshot.data();

  if (!profileSnapshot.exists()) {
    const legacyMemberSnapshot = await getDoc(memberDocument(user.uid, LEGACY_BUSINESS_ID));
    const legacyMember = legacyMemberSnapshot.data();
    if (!legacyMemberSnapshot.exists() || !["manager", "employee"].includes(legacyMember?.role)) {
      await signOut(firebaseAuth);
      currentUser = null;
      showAuthScreen("This account is not registered with a company. Register a company or join with an invite code.");
      return false;
    }
    profile = {
      businessId: LEGACY_BUSINESS_ID,
      role: legacyMember.role,
      email: user.email || "",
      createdAt: new Date().toISOString()
    };
    await setDoc(profileRef, profile);
  }

  if (!profile || typeof profile.businessId !== "string" || !["manager", "employee"].includes(profile.role)) {
    await signOut(firebaseAuth);
    currentUser = null;
    showAuthScreen("This account has an invalid company profile. Contact support.");
    return false;
  }
  businessId = profile.businessId;
  const memberSnapshot = await getDoc(memberDocument(user.uid, businessId));
  const member = memberSnapshot.data();
  if (!memberSnapshot.exists() || !["manager", "employee"].includes(member?.role) || member.role !== profile.role) {
    await signOut(firebaseAuth);
    currentUser = null;
    businessId = null;
    showAuthScreen("This account does not have valid access to its company.");
    return false;
  }

  userRole = member.role;
  if (userRole === "employee" && !isValidEmployeeName(profile.displayName)) {
    showAuthScreen("Enter your full name so managers can identify your entries and requests.", "name");
    return false;
  }
  currentDisplayName = isValidEmployeeName(profile.displayName)
    ? profile.displayName.trim()
    : (user.displayName || user.email || "Manager").slice(0, 80);
  const companySnapshot = await getDoc(businessDocument(businessId));
  const companyName = companySnapshot.data()?.name || "HustleMoney legacy company";
  $("sessionIdentity").textContent = `${currentDisplayName} · ${member.email || user.email} · ${userRole} · ${companyName}`;
  $("authPassword").value = "";
  $("companyManagerPassword").value = "";
  $("employeeSignupPassword").value = "";
  document.querySelectorAll(".manager-only").forEach((element) => {
    element.hidden = userRole !== "manager";
  });
  $("lockScreen").style.display = "none";
  bootApp();
  return true;
}

async function restoreSession() {
  showAuthScreen();
  try {
    await initFirebase();
    if (firebaseAuth.currentUser) {
      if (firebaseAuth.currentUser.isAnonymous) {
        await signOut(firebaseAuth);
      } else {
        await openUserSession(firebaseAuth.currentUser);
      }
    }
  } catch (error) {
    console.error("Could not restore sign-in:", error);
    showAuthScreen("Could not connect to Firebase. Check your connection and try again.");
  }
}

async function handleSignIn(event) {
  event.preventDefault();
  const submit = $("authSubmit");
  submit.disabled = true;
  $("lockMessage").textContent = "Signing in…";
  try {
    await initFirebase();
    const credentials = await signInWithEmailAndPassword(
      firebaseAuth,
      $("authEmail").value.trim(),
      $("authPassword").value
    );
    await openUserSession(credentials.user);
  } catch (error) {
    console.error("Sign-in failed:", error);
    const message = error.code === "auth/invalid-credential" || error.code === "auth/wrong-password"
      ? "Email or password is incorrect."
      : error.code === "auth/operation-not-allowed"
        ? "Enable Email/Password sign-in in Firebase Authentication."
      : error.code === "auth/too-many-requests"
        ? "Too many sign-in attempts. Wait a while and try again."
        : "Could not sign in. Check your connection and account details.";
    showAuthScreen(message);
  } finally {
    submit.disabled = false;
  }
}

async function registerCompany(event) {
  event.preventDefault();
  const submit = $("companySignupSubmit");
  submit.disabled = true;
  let createdUser = null;
  let companyCreated = false;
  try {
    const companyName = $("companyNameInput").value.trim();
    if (!companyName) {
      $("lockMessage").textContent = "Enter a company name.";
      return;
    }
    await initFirebase();
    const credentials = await createUserWithEmailAndPassword(
      firebaseAuth,
      $("companyManagerEmail").value.trim(),
      $("companyManagerPassword").value
    );
    createdUser = credentials.user;
    const newBusinessId = crypto.randomUUID();
    const email = credentials.user.email || $("companyManagerEmail").value.trim();
    const createdAt = new Date().toISOString();
    const batch = writeBatch(firebaseDb);
    batch.set(businessDocument(newBusinessId), {
      name: companyName,
      ownerUid: credentials.user.uid,
      createdAt
    });
    batch.set(memberDocument(credentials.user.uid, newBusinessId), {
      role: "manager",
      email,
      createdAt
    });
    batch.set(userProfileDocument(credentials.user.uid), {
      businessId: newBusinessId,
      role: "manager",
      email,
      createdAt
    });
    await batch.commit();
    companyCreated = true;
    $("companySignupForm").reset();
    await openUserSession(credentials.user);
  } catch (error) {
    console.error("Company registration failed:", error);
    if (createdUser && !companyCreated) {
      try {
        await deleteUser(createdUser);
      } catch (rollbackError) {
        console.error("Could not remove incomplete company registration:", rollbackError);
      }
      try {
        await signOut(firebaseAuth);
      } catch (signOutError) {
        console.error("Could not sign out after failed company registration:", signOutError);
      }
    } else if (createdUser) {
      try {
        await signOut(firebaseAuth);
      } catch (signOutError) {
        console.error("Could not sign out after company registration:", signOutError);
      }
      showAuthScreen("Company registered, but could not open the account. Please sign in.");
    }
    if (!createdUser || !companyCreated) {
      $("lockMessage").textContent = error.code === "auth/email-already-in-use"
        ? "An account already uses this email."
        : error.code === "auth/operation-not-allowed"
          ? "Enable Email/Password sign-in in Firebase Authentication."
          : "Could not register the company. Check the information and try again.";
    }
  } finally {
    submit.disabled = false;
  }
}

async function registerEmployee(event) {
  event.preventDefault();
  const submit = $("employeeSignupSubmit");
  submit.disabled = true;
  let createdUser = null;
  let membershipCreated = false;
  try {
    const enteredCode = $("employeeInviteCode").value.trim();
    const isReadableCode = /^[A-Z]{2}-\d{3}-\d$/i.test(enteredCode);
    const separator = enteredCode.indexOf(".");
    if (!isReadableCode && (separator <= 0 || separator === enteredCode.length - 1)) {
      throw Object.assign(new Error("Invalid invite code"), { code: "invite/invalid" });
    }
    const employeeName = $("employeeDisplayName").value.trim();
    if (!isValidEmployeeName(employeeName)) {
      throw Object.assign(new Error("A valid employee name is required"), { code: "employee/name-required" });
    }
    const inviteCode = isReadableCode ? enteredCode.toUpperCase() : enteredCode;
    let tenantId = isReadableCode ? "" : inviteCode.slice(0, separator);
    await initFirebase();
    const credentials = await createUserWithEmailAndPassword(
      firebaseAuth,
      $("employeeSignupEmail").value.trim(),
      $("employeeSignupPassword").value
    );
    createdUser = credentials.user;
    const codeHash = await hashInviteCode(inviteCode);
    const inviteRef = isReadableCode
      ? inviteCodeIndexDocument(codeHash)
      : inviteCodeDocument(codeHash, tenantId);
    const inviteSnapshot = await getDoc(inviteRef);
    if (!inviteSnapshot.exists() || inviteSnapshot.data().active !== true) {
      throw Object.assign(new Error("Invalid invite code"), { code: "invite/invalid" });
    }
    if (isReadableCode) tenantId = inviteSnapshot.data().businessId;
    if (typeof tenantId !== "string" || !tenantId) {
      throw Object.assign(new Error("Invalid invite code"), { code: "invite/invalid" });
    }
    const email = credentials.user.email || $("employeeSignupEmail").value.trim();
    const createdAt = new Date().toISOString();
    const batch = writeBatch(firebaseDb);
    batch.set(memberDocument(credentials.user.uid, tenantId), {
      role: "employee",
      email,
      inviteCodeHash: codeHash,
      createdAt
    });
    batch.set(userProfileDocument(credentials.user.uid), {
      businessId: tenantId,
      role: "employee",
      email,
      displayName: employeeName,
      createdAt
    });
    await batch.commit();
    membershipCreated = true;
    $("employeeSignupForm").reset();
    await openUserSession(credentials.user);
  } catch (error) {
    console.error("Employee registration failed:", error);
    if (createdUser && !membershipCreated) {
      try {
        await deleteUser(createdUser);
      } catch (rollbackError) {
        console.error("Could not remove incomplete employee registration:", rollbackError);
      }
      try {
        await signOut(firebaseAuth);
      } catch (signOutError) {
        console.error("Could not sign out after failed employee registration:", signOutError);
      }
    } else if (createdUser) {
      try {
        await signOut(firebaseAuth);
      } catch (signOutError) {
        console.error("Could not sign out after employee registration:", signOutError);
      }
      showAuthScreen("Employee registration finished, but could not open the account. Please sign in.");
    }
    if (!createdUser || !membershipCreated) {
      $("lockMessage").textContent = error.code === "invite/invalid"
        ? "That company invite code is invalid or has been revoked."
        : error.code === "employee/name-required"
          ? "Enter your full name (2 to 80 characters)."
        : error.code === "auth/email-already-in-use"
          ? "An account already uses this email. Sign in with that account instead."
          : error.code === "auth/operation-not-allowed"
            ? "Enable Email/Password sign-in in Firebase Authentication."
            : "Could not join the company. Check the invite code and try again.";
    }
  } finally {
    submit.disabled = false;
  }
}

async function saveEmployeeName(event) {
  event.preventDefault();
  const submit = $("employeeNameSetupSubmit");
  const displayName = $("employeeNameSetup").value.trim();
  if (!isValidEmployeeName(displayName)) {
    $("lockMessage").textContent = "Enter your full name (2 to 80 characters).";
    return;
  }
  if (!currentUser) {
    showAuthScreen("Please sign in again to complete your employee profile.");
    return;
  }

  submit.disabled = true;
  try {
    await updateDoc(userProfileDocument(currentUser.uid), { displayName });
    $("employeeNameSetupForm").reset();
    await openUserSession(currentUser);
  } catch (error) {
    console.error("Could not save employee name:", error);
    $("lockMessage").textContent = "Could not save your name. Check your connection and try again.";
  } finally {
    submit.disabled = false;
  }
}

async function handleSignOut() {
  if (requestUnsubscribe) requestUnsubscribe();
  if (inviteUnsubscribe) inviteUnsubscribe();
  await signOut(firebaseAuth);
  location.reload();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === tabName);
  });
  if (tabName === "insights") {
    setTimeout(() => Object.values(categoryCharts).forEach((chart) => chart?.resize()), 0);
  }
}

function bootApp() {
  if (appInitialized) return;
  appInitialized = true;
  loadData();
  $("date").value = todayISO();
  applyTranslations();
  render();
  registerServiceWorker();
  startCloudSync().catch((error) => {
    console.error("Could not start cloud synchronization:", error);
  });
}

function init() {
  $("authForm").addEventListener("submit", handleSignIn);
  $("companySignupForm").addEventListener("submit", registerCompany);
  $("employeeSignupForm").addEventListener("submit", registerEmployee);
  $("employeeNameSetupForm").addEventListener("submit", saveEmployeeName);
  $("showCompanySignup").addEventListener("click", () => showAuthScreen("", "company"));
  $("showEmployeeSignup").addEventListener("click", () => showAuthScreen("", "employee"));
  document.querySelectorAll(".backToSignIn").forEach((button) => {
    button.addEventListener("click", () => showAuthScreen());
  });
  $("signOutBtn").addEventListener("click", handleSignOut);
  $("transactionForm").addEventListener("submit", addTransaction);
  $("cancelEditBtn").addEventListener("click", resetTransactionForm);
  $("txList").addEventListener("click", onTransactionAction);
  $("txList").addEventListener("click", requestTransactionDeletion);
  $("approvalList").addEventListener("click", decideEditRequest);
  $("createInviteBtn").addEventListener("click", createInviteCode);
  $("copyInviteBtn").addEventListener("click", copyInviteCode);
  $("inviteList").addEventListener("click", revokeInviteCode);
  $("undoBtn").addEventListener("click", undoLast);
  $("clearBtn").addEventListener("click", clearAll);
  $("exportBtn").addEventListener("click", exportCSV);
  $("currency").addEventListener("change", () => {
    currency = $("currency").value;
    localStorage.setItem(KEYS.currency, currency);
    render();
  });
  $("monthFilter").addEventListener("change", render);
  $("langSelect").addEventListener("change", () => {
    currentLang = $("langSelect").value;
    localStorage.setItem(KEYS.language, currentLang);
    applyTranslations();
    render();
  });
  $("heroCtaPrimary").addEventListener("click", () => $("app").scrollIntoView({ behavior: "smooth" }));
  $("heroCtaSecondary").addEventListener("click", () => window.open("tutorial.html", "_blank", "noopener"));
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });
  restoreSession();
}

init();
