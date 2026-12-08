import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getAuth,
  signInAnonymously,
  setPersistence,
  inMemoryPersistence
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  writeBatch,
  getDocs,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const KEYS = {
  transactions: "hustlemoney_transactions_v1",
  currency: "hustlemoney_currency_v1",
  language: "hustlemoney_lang_v1",
  pin: "hustlemoney_pin_v1"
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
    transactionsTitle: "Transactions", spendingTitle: "Spending by Category (expenses only, filtered by month)",
    chartNote: "This chart and table show expenses for the selected month. “All” includes every month.",
    tableHeaderCategory: "Category", tableHeaderAmount: "Amount", tableHeaderPercent: "% of expenses",
    noData: "No expense data for this period.", noDate: "no date",
    alertEnterAmount: "Please enter an amount.", alertValidPositive: "Please enter a valid positive number.",
    alertNoUndo: "No transactions to undo.", alertConfirmClear: "Are you sure you want to delete ALL transactions?",
    alertNoDataExport: "No data to export.", lastUndonePrefix: "Last transaction undone:",
    footerText: "Data is stored in your browser (local only).<br>HustleMoney Tracker – Bright TODAN.",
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
    transactionsTitle: "Opérations", spendingTitle: "Dépenses par catégorie (dépenses uniquement, filtrées par mois)",
    chartNote: "Ce graphique et ce tableau montrent les dépenses du mois sélectionné. « Tous » inclut tous les mois.",
    tableHeaderCategory: "Catégorie", tableHeaderAmount: "Montant", tableHeaderPercent: "% des dépenses",
    noData: "Aucune dépense pour cette période.", noDate: "sans date",
    alertEnterAmount: "Veuillez saisir un montant.", alertValidPositive: "Veuillez saisir un nombre positif valide.",
    alertNoUndo: "Aucune opération à annuler.", alertConfirmClear: "Voulez-vous supprimer TOUTES les opérations ?",
    alertNoDataExport: "Aucune donnée à exporter.", lastUndonePrefix: "Dernière opération annulée :",
    footerText: "Les données sont stockées dans ton navigateur (en local).<br>HustleMoney Tracker – Bright TODAN.",
    catGeneral: "Général", catFood: "Nourriture", catTransport: "Transport", catInternet: "Internet",
    catRent: "Loyer", catBusiness: "Business", catUSC: "USC", catCampusFrance: "Campus France",
    catSavings: "Épargne", catOther: "Autre / Perso"
  }
};

let transactions = [];
let currency = "USD";
let currentLang = "en";
let categoryChart = null;
let appInitialized = false;
let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;
let syncStarted = false;
const BUSINESS_ID = "main";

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
    updatedAt: tx.updatedAt || ""
  }));
}

function createTransactionId() {
  return globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID()
    : `tx-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function hashPin(pin) {
  const encoded = new TextEncoder().encode(`hustlemoney:${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function initFirebase() {
  if (!firebaseApp) {
    firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    firebaseAuth = getAuth(firebaseApp);
    firebaseDb = getFirestore(firebaseApp);
    await setPersistence(firebaseAuth, inMemoryPersistence);
  }
  if (!firebaseAuth.currentUser) {
    await signInAnonymously(firebaseAuth);
  }
  return firebaseDb;
}

function businessDocument() {
  return doc(firebaseDb, "hustlemoney", BUSINESS_ID);
}

function transactionsCollection() {
  return collection(firebaseDb, "hustlemoney", BUSINESS_ID, "transactions");
}

function loadData() {
  try {
    transactions = normalizeTransactions(JSON.parse(localStorage.getItem(KEYS.transactions) || "[]"));
  } catch {
    transactions = [];
  }
  currency = localStorage.getItem(KEYS.currency) || "USD";
  currentLang = ["en", "fr"].includes(localStorage.getItem(KEYS.language)) ? localStorage.getItem(KEYS.language) : "en";
  $("currency").value = currency;
  $("langSelect").value = currentLang;
}

function saveTransactions() {
  localStorage.setItem(KEYS.transactions, JSON.stringify(transactions));
}

async function startCloudSync() {
  if (syncStarted) return;
  syncStarted = true;
  await initFirebase();
  const txQuery = query(transactionsCollection(), orderBy("createdAt", "asc"));
  onSnapshot(txQuery, (snapshot) => {
    transactions = normalizeTransactions(snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data()
    })));
    saveTransactions();
    render();
  }, (error) => {
    console.error("Cloud sync failed:", error);
  });
}

async function saveCloudTransaction(tx) {
  await setDoc(doc(transactionsCollection(), tx.id), tx);
}

async function deleteCloudTransaction(txId) {
  await deleteDoc(doc(transactionsCollection(), txId));
}

async function clearCloudTransactions() {
  const snapshot = await getDocs(transactionsCollection());
  const batch = writeBatch(firebaseDb);
  snapshot.docs.forEach((item) => batch.delete(item.ref));
  await batch.commit();
}

function passesMonthFilter(tx) {
  const month = $("monthFilter").value;
  if (month === "all" || !tx.date) return true;
  const date = new Date(`${tx.date}T00:00:00`);
  return !Number.isNaN(date.getTime()) && String(date.getMonth() + 1) === month;
}

function applyTranslations() {
  const ids = ["heroBadge","heroSub","heroFeat1Title","heroFeat1Text","heroFeat2Title","heroFeat2Text","heroFeat3Title","heroFeat3Text","heroFeat4Title","heroFeat4Text","heroCtaPrimary","heroCtaSecondary","currencyLabel","monthLabel","languageLabel","totalIncomeLabel","totalExpenseLabel","balanceLabel","typeLabel","amountLabel","categoryLabel","noteLabel","dateLabel","transactionsTitle","spendingTitle","chartNote","tableHeaderCategory","tableHeaderAmount","tableHeaderPercent"];
  ids.forEach((id) => { if ($(id)) $(id).textContent = t(id); });
  $("addBtn").textContent = t("addTransactionButton");
  $("undoBtn").textContent = t("undoLastButton");
  $("exportBtn").textContent = t("exportCsvButton");
  $("clearBtn").textContent = t("clearAllButton");
  $("footerText").innerHTML = t("footerText");

  const categoryKeys = { General: "catGeneral", Food: "catFood", Transport: "catTransport", Internet: "catInternet", Rent: "catRent", Business: "catBusiness", USC: "catUSC", "Campus France": "catCampusFrance", Savings: "catSavings", Other: "catOther" };
  [...$("category").options].forEach((option) => { option.textContent = t(categoryKeys[option.value]); });
}

function expenseTotals(list) {
  return list.reduce((totals, tx) => {
    if (tx.type === "expense") totals[tx.category || "Uncategorized"] = (totals[tx.category || "Uncategorized"] || 0) + Math.abs(tx.amount);
    return totals;
  }, {});
}

function renderCategoryTotals(totals) {
  const body = $("categoryTotalsBody");
  body.innerHTML = "";
  const entries = Object.entries(totals).filter(([, value]) => value > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 3;
    cell.textContent = t("noData");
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

function updateChart(expenses) {
  const totals = expenseTotals(expenses);
  const labels = Object.keys(totals).filter((key) => totals[key] > 0);
  const data = labels.map((key) => totals[key]);
  const ctx = $("categoryChart").getContext("2d");

  if (!labels.length) {
    if (categoryChart) { categoryChart.destroy(); categoryChart = null; }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    renderCategoryTotals({});
    return;
  }

  const colors = ["#22c55e","#3b82f6","#f97316","#e11d48","#a855f7","#14b8a6","#facc15","#4b5563","#ec4899","#10b981"];
  if (categoryChart) {
    categoryChart.data.labels = labels;
    categoryChart.data.datasets[0].data = data;
    categoryChart.data.datasets[0].backgroundColor = labels.map((_, i) => colors[i % colors.length]);
    categoryChart.update();
  } else {
    categoryChart = new Chart(ctx, {
      type: "pie",
      data: { labels, datasets: [{ data, backgroundColor: labels.map((_, i) => colors[i % colors.length]) }] },
      options: { plugins: {       legend: { position: "bottom", labels: { color: "#475569", font: { size: 11 } } } } }
    });
  }
  renderCategoryTotals(totals);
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
    row.innerHTML = `<div class="tx-left"><div class="tx-type"></div><div class="tx-label"></div><div class="tx-meta"></div></div><div></div>`;
    row.querySelector(".tx-type").textContent = tx.type === "income" ? "INCOME" : "EXPENSE";
    row.querySelector(".tx-label").textContent = `${tx.category || "Uncategorized"}${tx.label ? " – " + tx.label : ""}`;
    row.querySelector(".tx-meta").textContent = `${tx.date || t("noDate")}${tx.time ? " · " + tx.time : ""}`;
    const amount = row.lastElementChild;
    amount.className = tx.type === "income" ? "tx-amount-income" : "tx-amount-expense";
    amount.textContent = `${tx.type === "income" ? "+" : "-"} ${currencySymbol()} ${formatNumber(tx.amount)}`;
    $("txList").appendChild(row);
  });

  $("totalIncome").textContent = `${currencySymbol()} ${formatNumber(income)}`;
  $("totalExpense").textContent = `${currencySymbol()} ${formatNumber(expense)}`;
  $("balance").textContent = `${currencySymbol()} ${formatNumber(income - expense)}`;
  updateChart(filtered.filter((tx) => tx.type === "expense"));
}

function addTransaction(event) {
  event.preventDefault();
  const amount = Number($("amount").value);
  if (!$("amount").value.trim()) { alert(t("alertEnterAmount")); return; }
  if (!Number.isFinite(amount) || amount <= 0) { alert(t("alertValidPositive")); return; }

  transactions.push({
    id: createTransactionId(),
    type: $("type").value,
    amount,
    label: $("label").value.trim(),
    category: $("category").value,
    date: $("date").value || todayISO(),
    time: nowTime(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: firebaseAuth?.currentUser?.uid || ""
  });
  saveTransactions();
  saveCloudTransaction(transactions[transactions.length - 1]).catch((error) => {
    console.error("Could not sync transaction:", error);
  });
  render();
  $("amount").value = "";
  $("label").value = "";
}

function undoLast() {
  if (!transactions.length) { alert(t("alertNoUndo")); return; }
  const last = transactions.pop();
  saveTransactions();
  if (last.id) {
    deleteCloudTransaction(last.id).catch((error) => console.error("Could not sync undo:", error));
  }
  render();
  alert(`${t("lastUndonePrefix")} ${last.type} - ${currencySymbol()} ${formatNumber(last.amount)} (${last.category || "Uncategorized"}${last.label ? " – " + last.label : ""})`);
}

function clearAll() {
  if (!confirm(t("alertConfirmClear"))) return;
  transactions = [];
  saveTransactions();
  clearCloudTransactions().catch((error) => console.error("Could not sync clear:", error));
  render();
}

function exportCSV() {
  if (!transactions.length) { alert(t("alertNoDataExport")); return; }
  const header = ["type", "amount", "category", "label", "date", "time", "currency"];
  const rows = transactions.map((tx) => [
    tx.type, tx.amount, tx.category || "", tx.label || "", tx.date || "", tx.time || "", currency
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

async function showLockScreen() {
  $("lockScreen").style.display = "flex";
  loadData();
  let sharedPinExists = false;
  try {
    await initFirebase();
    const sharedSettings = await getDoc(businessDocument());
    sharedPinExists = sharedSettings.exists() && Boolean(sharedSettings.data().pinHash);
  } catch (error) {
    console.error("Could not reach shared account:", error);
    if (error.code === "auth/admin-restricted-operation") {
      $("lockMessage").textContent =
        "Firebase Anonymous sign-in is disabled. Enable it in Firebase Authentication > Sign-in method.";
    } else {
      $("lockMessage").textContent = "Could not connect to shared data.";
    }
  }

  if (sharedPinExists) {
    $("lockScreen").dataset.mode = "unlock";
    $("lockTitle").textContent = "Enter your PIN";
    $("lockSubtitle").textContent = "This protects your HustleMoney data on this device.";
    $("lockPrimaryBtn").textContent = "Unlock";
    $("lockResetBtn").hidden = false;
  } else {
    $("lockScreen").dataset.mode = "setup";
    $("lockTitle").textContent = "Set your 4-digit PIN";
    $("lockSubtitle").textContent = "This PIN will protect your HustleMoney data on this device.";
    $("lockPrimaryBtn").textContent = "Save PIN";
    $("lockResetBtn").hidden = true;
  }
  $("lockPinInput").value = "";
  if (!($("lockMessage").textContent)) $("lockMessage").textContent = "";
  setTimeout(() => $("lockPinInput").focus(), 50);
}

function hideLockScreen() {
  $("lockScreen").style.display = "none";
}

async function handleLockPrimary() {
  const pin = $("lockPinInput").value.trim();
  if (!/^\d{4}$/.test(pin)) {
    $("lockMessage").textContent = "PIN must be 4 digits.";
    return;
  }

  if ($("lockScreen").dataset.mode === "setup") {
    try {
      await initFirebase();
      await setDoc(businessDocument(), {
        pinHash: await hashPin(pin),
        updatedAt: new Date().toISOString()
      });
      const migration = transactions.map((tx) => ({
        id: tx.id || createTransactionId(),
        ...tx
      }));
      const batch = writeBatch(firebaseDb);
      migration.forEach((tx) => {
        batch.set(doc(transactionsCollection(), tx.id), tx);
      });
      if (migration.length) await batch.commit();
    } catch (error) {
      $("lockMessage").textContent =
        error.code === "auth/admin-restricted-operation"
          ? "Enable Anonymous sign-in in Firebase Authentication > Sign-in method."
          : "Could not connect to shared data.";
      console.error(error);
      return;
    }
    bootApp();
    hideLockScreen();
  } else {
    try {
      await initFirebase();
      const sharedSettings = await getDoc(businessDocument());
      const pinHash = sharedSettings.data()?.pinHash;
      if (pinHash && await hashPin(pin) === pinHash) {
        bootApp();
        hideLockScreen();
      } else {
        $("lockMessage").textContent = "Incorrect PIN.";
      }
    } catch (error) {
      $("lockMessage").textContent = "Could not connect to shared data.";
      console.error(error);
    }
  }
}

async function resetData() {
  if (!confirm("This will erase ALL your HustleMoney data and your PIN on this device. Continue?")) return;
  try {
    await initFirebase();
    await clearCloudTransactions();
    await deleteDoc(businessDocument());
  } catch (error) {
    console.error("Could not reset shared data:", error);
  }
  Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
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
  if (tabName === "insights" && categoryChart) {
    setTimeout(() => categoryChart.resize(), 0);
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
  $("lockPrimaryBtn").addEventListener("click", handleLockPrimary);
  $("lockResetBtn").addEventListener("click", resetData);
  $("lockPinInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") handleLockPrimary();
  });

  $("transactionForm").addEventListener("submit", addTransaction);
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
  showLockScreen();
}

init();
