const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");
const dashboard = document.querySelector("#dashboard");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks?.classList.toggle("open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(loginForm).get("loginEmail");
  loginMessage.textContent = `Signed in successfully as ${email}.`;
  loginMessage.classList.add("success");
});

const amountInput = document.querySelector("#amount");
const termInput = document.querySelector("#term");
const amountValue = document.querySelector("#amountValue");
const termValue = document.querySelector("#termValue");
const monthlyPayment = document.querySelector("#monthlyPayment");
const principalValue = document.querySelector("#principalValue");
const interestValue = document.querySelector("#interestValue");
const totalValue = document.querySelector("#totalValue");
const summary = document.querySelector("#summary");

const formatRupees = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function updateEstimate() {
  if (!amountInput || !termInput || !monthlyPayment) return;

  const principal = Number(amountInput.value);
  const months = Number(termInput.value);
  const monthlyRate = 0.115 / 12;
  const payment =
    (principal * monthlyRate * (1 + monthlyRate) ** months) /
    ((1 + monthlyRate) ** months - 1);

  amountValue.textContent = formatRupees(principal);
  termValue.textContent = `${months} months`;
  monthlyPayment.textContent = formatRupees(payment);
  if (principalValue) principalValue.textContent = formatRupees(principal);
  if (interestValue) interestValue.textContent = formatRupees(payment * months - principal);
  if (totalValue) totalValue.textContent = formatRupees(payment * months);
  if (summary) summary.textContent = `Fixed estimate for a ${months}-month term.`;
}

amountInput?.addEventListener("input", updateEstimate);
termInput?.addEventListener("input", updateEstimate);
updateEstimate();

const loanForm = document.querySelector("#loanForm");
const formMessage = document.querySelector("#formMessage");

loanForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!loanForm.reportValidity()) return;

  const data = new FormData(loanForm);
  const name = data.get("name")?.trim();
  const amount = Number(data.get("amount"));
  formMessage.textContent = `Thank you${name ? `, ${name}` : ""}. Your application is ready for review.`;
  formMessage.classList.add("success");

  const receipt = document.querySelector("#loanReceipt");
  const receiptName = document.querySelector("#receiptName");
  const receiptAmount = document.querySelector("#receiptAmount");
  const receiptReference = document.querySelector("#receiptReference");
  if (receipt) {
    receipt.hidden = false;
    if (receiptName) receiptName.textContent = name || "-";
    if (receiptAmount) receiptAmount.textContent = formatRupees(amount);
    if (receiptReference) {
      receiptReference.textContent = `RL-${Date.now().toString().slice(-7)}`;
    }
  }
  loanForm.reset();
});

const loanStatus = document.querySelector("#loanStatus");
const loanTable = document.querySelector("#loanTable");
const loanFilterMessage = document.querySelector("#loanFilterMessage");

loanStatus?.addEventListener("change", () => {
  const selected = loanStatus.value;
  let visibleCount = 0;

  loanTable?.querySelectorAll("tbody tr").forEach((row) => {
    const visible = selected === "all" || row.dataset.status === selected;
    row.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  loanFilterMessage.textContent =
    visibleCount === 1 ? "1 loan displayed" : `${visibleCount} loans displayed`;
});

const faqSearch = document.querySelector("#faqSearch");
const faqItems = document.querySelectorAll("#faqList details");
const faqMessage = document.querySelector("#faqMessage");

faqSearch?.addEventListener("input", () => {
  const query = faqSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  faqItems.forEach((item) => {
    const searchableText =
      `${item.textContent} ${item.dataset.keywords || ""}`.toLowerCase();
    const visible = !query || searchableText.includes(query);
    item.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (faqMessage) faqMessage.hidden = visibleCount !== 0;
});

const emiStatus = document.querySelector("#emiStatus");
const emiTable = document.querySelector("#emiTable");
const emiFilterMessage = document.querySelector("#emiFilterMessage");

emiStatus?.addEventListener("change", () => {
  const selected = emiStatus.value;
  let visibleCount = 0;

  emiTable?.querySelectorAll("tbody tr").forEach((row) => {
    const visible = selected === "all" || row.dataset.status === selected;
    row.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  emiFilterMessage.textContent =
    visibleCount === 1
      ? "1 payment displayed"
      : `${visibleCount} payments displayed`;
});

const downloadPayments = document.querySelector("#downloadPayments");

downloadPayments?.addEventListener("click", () => {
  const rows = [
    ["Date", "Payment", "Method", "Status"],
    ["08 Aug 2026", "₹1,250", "Bank transfer", "Paid"],
    ["07 Jul 2026", "₹1,250", "Bank transfer", "Paid"],
  ];
  const csv = rows
    .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "rapidloan-payment-record.csv";
  link.click();
  URL.revokeObjectURL(url);
});

const approvalStatus = document.querySelector("#approvalStatus");
const approvalRows = document.querySelector("#approvalRows");
const visibleCount = document.querySelector("#visibleCount");
const approvalMessage = document.querySelector("#approvalMessage");
const pendingCount = document.querySelector("#pendingCount");
const approvedCount = document.querySelector("#approvedCount");
const queueCount = document.querySelector("#queueCount");

function updateApprovalSummary() {
  if (!approvalRows) return;
  const rows = [...approvalRows.querySelectorAll("tr")];
  if (pendingCount) {
    pendingCount.textContent = String(
      rows.filter((row) => row.dataset.status === "pending").length,
    );
  }
  if (approvedCount) {
    approvedCount.textContent = String(
      rows.filter((row) => row.dataset.status === "approved").length,
    );
  }
  if (queueCount) queueCount.textContent = String(rows.length);
}

approvalStatus?.addEventListener("change", () => {
  if (!approvalRows) return;
  const selected = approvalStatus.value;
  let count = 0;

  approvalRows.querySelectorAll("tr").forEach((row) => {
    const visible = selected === "all" || row.dataset.status === selected;
    row.hidden = !visible;
    if (visible) count += 1;
  });

  if (visibleCount) {
    visibleCount.textContent =
      count === 1 ? "1 application" : `${count} applications`;
  }
});

approvalRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const row = button.closest("tr");
  const applicant = row.querySelector("td strong").textContent;
  const status = button.dataset.action;
  row.dataset.status = status;

  const statusCell = row.querySelector('[data-label="Status"]');
  const decisionCell = row.querySelector('[data-label="Decision"]');
  const label = status === "approved" ? "Approved" : "Rejected";
  const pillClass = status === "approved" ? "approved-pill" : "rejected-pill";

  statusCell.innerHTML =
    `<span class="status-pill ${pillClass}"><span aria-hidden="true">${status === "approved" ? "✓" : "×"}</span> ${label}</span>`;
  decisionCell.innerHTML =
    '<button class="decision-button" type="button" disabled>Decided</button>';
  if (approvalMessage) {
    approvalMessage.textContent = `${applicant} marked as ${label.toLowerLowerCase()}.`;
  }
  updateApprovalSummary();

  if (approvalStatus?.value && approvalStatus.value !== "all") {
    approvalStatus.dispatchEvent(new Event("change"));
  }
});

updateApprovalSummary();
