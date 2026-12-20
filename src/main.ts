import "./style.css";
import { calculatorDefaults, checks, faqs, pricingTiers } from "./data";

/* ---------- Mobile navigation ---------- */

function initMenu(): void {
  const button = document.querySelector<HTMLButtonElement>("[data-menu-button]");
  const nav = document.querySelector<HTMLElement>("[data-site-nav]");
  if (!button || !nav) return;

  const setOpen = (open: boolean): void => {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
}

/* ---------- "What we check" list ---------- */

function renderChecks(): void {
  const list = document.querySelector<HTMLOListElement>("[data-check-list]");
  if (!list) return;

  list.innerHTML = checks
    .map(
      (check) => `
      <li class="check-item">
        <span class="check-number" aria-hidden="true">${check.number}</span>
        <div class="check-body">
          <h3>${check.title}</h3>
          <p>${check.detail}</p>
        </div>
        <p class="check-example"><span>Seen in the wild</span>${check.example}</p>
      </li>`,
    )
    .join("");
}

/* ---------- Savings calculator ---------- */

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function initCalculator(): void {
  const form = document.querySelector<HTMLFormElement>("[data-calculator]");
  if (!form) return;

  const agentsInput = form.querySelector<HTMLInputElement>("#calc-agents");
  const runsInput = form.querySelector<HTMLInputElement>("#calc-runs");
  const costInput = form.querySelector<HTMLInputElement>("#calc-cost");
  const spendEl = document.querySelector<HTMLElement>('[data-result="spend"]');
  const wasteEl = document.querySelector<HTMLElement>('[data-result="waste"]');
  const noteEl = document.querySelector<HTMLElement>('[data-result="note"]');
  if (!agentsInput || !runsInput || !costInput || !spendEl || !wasteEl || !noteEl) return;

  const outputs = {
    agents: form.querySelector<HTMLOutputElement>('[data-output="agents"]'),
    runs: form.querySelector<HTMLOutputElement>('[data-output="runs"]'),
    cost: form.querySelector<HTMLOutputElement>('[data-output="cost"]'),
  };

  const update = (): void => {
    const agents = Number(agentsInput.value);
    const runs = Number(runsInput.value);
    const cost = Number(costInput.value);

    if (outputs.agents) outputs.agents.textContent = String(agents);
    if (outputs.runs) outputs.runs.textContent = runs.toLocaleString("en-US");
    if (outputs.cost) outputs.cost.textContent = `$${cost.toFixed(2)}`;

    const monthlySpend = agents * runs * 30 * cost;
    const monthlyWaste = monthlySpend * calculatorDefaults.wasteRate;

    spendEl.textContent = currency.format(monthlySpend);
    wasteEl.innerHTML = `${currency.format(monthlyWaste)}<span> / month</span>`;
    noteEl.textContent = `That is roughly ${currency.format(monthlyWaste * 12)} a year running without an owner.`;
  };

  for (const input of [agentsInput, runsInput, costInput]) {
    input.addEventListener("input", update);
  }
  form.addEventListener("submit", (event) => event.preventDefault());
  update();
}

/* ---------- Pricing with billing toggle ---------- */

type BillingPeriod = "monthly" | "annual";

function renderPricing(period: BillingPeriod): void {
  const grid = document.querySelector<HTMLElement>("[data-pricing-grid]");
  if (!grid) return;

  grid.innerHTML = pricingTiers
    .map((tier) => {
      const price = period === "monthly" ? tier.monthly : tier.annualPerMonth;
      const billed =
        period === "monthly"
          ? "Billed monthly. Cancel any time."
          : `Billed annually (${currency.format(tier.annualPerMonth * 12)} / year).`;
      return `
      <article class="tier${tier.featured ? " tier-featured" : ""}">
        ${tier.featured ? '<p class="tier-flag">Most teams start here</p>' : ""}
        <h3>${tier.name}</h3>
        <p class="tier-blurb">${tier.blurb}</p>
        <p class="tier-price">
          <span class="tier-amount">${currency.format(price)}</span>
          <span class="tier-unit">${tier.unit}</span>
        </p>
        <p class="tier-billed">${billed}</p>
        <ul class="tier-features">
          ${tier.features.map((feature) => `<li>${feature}</li>`).join("")}
        </ul>
        <a class="button ${tier.featured ? "button-primary" : "button-quiet"}" href="#get-started">${tier.cta}</a>
      </article>`;
    })
    .join("");
}

function initPricing(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-billing]");
  const note = document.querySelector<HTMLElement>("[data-billing-note]");
  if (buttons.length === 0) return;

  const setPeriod = (period: BillingPeriod): void => {
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset["billing"] === period));
    });
    if (note) {
      note.textContent =
        period === "monthly"
          ? "Prices in USD, billed monthly."
          : "Prices in USD per month, billed annually — 20% saved.";
    }
    renderPricing(period);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const period = button.dataset["billing"];
      if (period === "monthly" || period === "annual") setPeriod(period);
    });
  });

  renderPricing("monthly");
}

/* ---------- FAQ accordion ---------- */

function renderFaqs(): void {
  const list = document.querySelector<HTMLElement>("[data-faq-list]");
  if (!list) return;

  list.innerHTML = faqs
    .map(
      (faq, index) => `
      <div class="faq-item">
        <h3 class="faq-question">
          <button
            type="button"
            class="faq-button"
            id="faq-button-${index}"
            aria-expanded="false"
            aria-controls="faq-panel-${index}"
          >
            <span>${faq.question}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div
          class="faq-panel"
          id="faq-panel-${index}"
          role="region"
          aria-labelledby="faq-button-${index}"
          hidden
        >
          <p>${faq.answer}</p>
        </div>
      </div>`,
    )
    .join("");

  list.querySelectorAll<HTMLButtonElement>(".faq-button").forEach((button) => {
    button.addEventListener("click", () => {
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  });
}

/* ---------- Final CTA form ---------- */

function initCtaForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-cta-form]");
  if (!form) return;

  const emailInput = form.querySelector<HTMLInputElement>("#cta-email");
  const message = form.querySelector<HTMLElement>("#cta-message");
  if (!emailInput || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (!looksValid) {
      message.textContent = "Please enter a valid work email, e.g. you@company.com.";
      message.className = "cta-message is-error";
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }

    emailInput.removeAttribute("aria-invalid");
    message.textContent = `Thank you — we'll write to ${email} within one working day with connection instructions for your first report.`;
    message.className = "cta-message is-success";
    form.reset();
  });

  emailInput.addEventListener("input", () => {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      emailInput.removeAttribute("aria-invalid");
      message.textContent = "";
      message.className = "cta-message";
    }
  });
}

initMenu();
renderChecks();
initCalculator();
initPricing();
renderFaqs();
initCtaForm();
