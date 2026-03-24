/**
 * Interactive document wizards: prompt for fields (invoice items, offer letter, proposals)
 * and write filled .md to input/<category>/. Supports all departments.
 */
import * as readline from "readline";
import { writeFileSync } from "fs";
import { join } from "path";
import chalk from "chalk";
import type { SealConfig } from "./config.js";
import { getInputDirPath } from "./input-output-dirs.js";

const DEPARTMENTS = [
  { slug: "operations", label: "Operations" },
  { slug: "engineering", label: "Engineering" },
  { slug: "marketing-pr", label: "Marketing & PR" },
  { slug: "finance-legal", label: "Finance & Legal" },
  { slug: "founder-director", label: "Founder/Director" },
  { slug: "product", label: "Product" },
  { slug: "hr", label: "HR" },
];

type WizardType = "invoice" | "offer-letter" | "project-tech-proposal" | "project-budget-proposal" | "generic-doc";

/** 12 sub-categories per department; each maps to a wizard type */
const DEPARTMENT_SUBCATEGORIES: Record<string, { label: string; wizard: WizardType }[]> = {
  "Operations": [
    { label: "SOP", wizard: "generic-doc" },
    { label: "Vendor agreement", wizard: "generic-doc" },
    { label: "Procurement request", wizard: "generic-doc" },
    { label: "Inventory sheet", wizard: "generic-doc" },
    { label: "Facility request", wizard: "generic-doc" },
    { label: "Incident report", wizard: "generic-doc" },
    { label: "Risk register", wizard: "generic-doc" },
    { label: "Business continuity", wizard: "generic-doc" },
    { label: "Runbook", wizard: "generic-doc" },
    { label: "Audit log", wizard: "generic-doc" },
    { label: "Compliance report", wizard: "generic-doc" },
    { label: "Capacity plan", wizard: "generic-doc" },
  ],
  "Engineering": [
    { label: "Project tech proposal", wizard: "project-tech-proposal" },
    { label: "Technical spec", wizard: "project-tech-proposal" },
    { label: "Architecture decision", wizard: "generic-doc" },
    { label: "API spec", wizard: "generic-doc" },
    { label: "Runbook", wizard: "generic-doc" },
    { label: "Incident postmortem", wizard: "generic-doc" },
    { label: "Security review", wizard: "generic-doc" },
    { label: "Dependency audit", wizard: "generic-doc" },
    { label: "Sprint retro", wizard: "generic-doc" },
    { label: "Code review checklist", wizard: "generic-doc" },
    { label: "Deployment runbook", wizard: "generic-doc" },
    { label: "Capacity plan", wizard: "generic-doc" },
  ],
  "Marketing & PR": [
    { label: "Press release", wizard: "generic-doc" },
    { label: "Campaign brief", wizard: "generic-doc" },
    { label: "Brand guide", wizard: "generic-doc" },
    { label: "Social calendar", wizard: "generic-doc" },
    { label: "Content brief", wizard: "generic-doc" },
    { label: "Influencer contract", wizard: "generic-doc" },
    { label: "Event brief", wizard: "generic-doc" },
    { label: "Crisis comms", wizard: "generic-doc" },
    { label: "Media kit", wizard: "generic-doc" },
    { label: "Competitor brief", wizard: "generic-doc" },
    { label: "Campaign report", wizard: "generic-doc" },
    { label: "Launch comms", wizard: "generic-doc" },
  ],
  "Finance & Legal": [
    { label: "Invoice", wizard: "invoice" },
    { label: "Quote", wizard: "invoice" },
    { label: "Contract", wizard: "generic-doc" },
    { label: "NDA", wizard: "generic-doc" },
    { label: "Budget approval", wizard: "generic-doc" },
    { label: "Expense report", wizard: "generic-doc" },
    { label: "Payment terms", wizard: "generic-doc" },
    { label: "Tax form", wizard: "generic-doc" },
    { label: "Audit memo", wizard: "generic-doc" },
    { label: "Legal hold", wizard: "generic-doc" },
    { label: "Compliance check", wizard: "generic-doc" },
    { label: "Payment reminder", wizard: "generic-doc" },
  ],
  "Founder/Director": [
    { label: "Board report", wizard: "generic-doc" },
    { label: "Strategy doc", wizard: "generic-doc" },
    { label: "Investor update", wizard: "generic-doc" },
    { label: "Cap table summary", wizard: "generic-doc" },
    { label: "Advisory agreement", wizard: "generic-doc" },
    { label: "Meeting minutes", wizard: "generic-doc" },
    { label: "Decision log", wizard: "generic-doc" },
    { label: "OKR review", wizard: "generic-doc" },
    { label: "Annual plan", wizard: "generic-doc" },
    { label: "Fundraising brief", wizard: "generic-doc" },
    { label: "Exit brief", wizard: "generic-doc" },
    { label: "Governance memo", wizard: "generic-doc" },
  ],
  "Product": [
    { label: "Project tech proposal", wizard: "project-tech-proposal" },
    { label: "Project budget proposal", wizard: "project-budget-proposal" },
    { label: "Product spec", wizard: "generic-doc" },
    { label: "PRD", wizard: "generic-doc" },
    { label: "Roadmap", wizard: "generic-doc" },
    { label: "Feature brief", wizard: "generic-doc" },
    { label: "Release notes", wizard: "generic-doc" },
    { label: "Backlog prioritization", wizard: "generic-doc" },
    { label: "Stakeholder update", wizard: "generic-doc" },
    { label: "Beta feedback", wizard: "generic-doc" },
    { label: "Product metrics", wizard: "generic-doc" },
    { label: "Launch checklist", wizard: "generic-doc" },
  ],
  "HR": [
    { label: "Offer letter", wizard: "offer-letter" },
    { label: "Employment contract", wizard: "generic-doc" },
    { label: "Performance review", wizard: "generic-doc" },
    { label: "Leave request", wizard: "generic-doc" },
    { label: "Job description", wizard: "generic-doc" },
    { label: "Onboarding checklist", wizard: "generic-doc" },
    { label: "Exit checklist", wizard: "generic-doc" },
    { label: "Training record", wizard: "generic-doc" },
    { label: "Policy acknowledgment", wizard: "generic-doc" },
    { label: "Timesheet", wizard: "generic-doc" },
    { label: "Recruitment brief", wizard: "generic-doc" },
    { label: "Compensation letter", wizard: "generic-doc" },
  ],
};

function ask(rl: readline.Interface, promptText: string, defaultValue?: string): Promise<string> {
  const suffix = defaultValue !== undefined ? ` [${defaultValue}]` : "";
  return new Promise((resolve) => {
    rl.question(`${promptText}${suffix}: `, (answer) => {
      resolve((answer.trim() || defaultValue) ?? "");
    });
  });
}

function askChoice(rl: readline.Interface, promptText: string, options: string[]): Promise<string> {
  const numbered = options.map((o, i) => `  ${i + 1}) ${o}`).join("\n");
  return new Promise((resolve) => {
    rl.question(`${promptText}\n${numbered}\nChoice (1-${options.length}): `, (answer) => {
      const n = parseInt(answer.trim(), 10);
      if (n >= 1 && n <= options.length) resolve(options[n - 1]);
      else resolve(options[0]);
    });
  });
}

function pickDepartment(rl: readline.Interface): Promise<{ slug: string; label: string }> {
  return askChoice(rl, "Department", DEPARTMENTS.map((d) => d.label)).then((label) => {
    const d = DEPARTMENTS.find((x) => x.label === label) ?? DEPARTMENTS[0];
    return { slug: d.slug, label: d.label };
  });
}

/** Invoice line item from wizard */
interface InvoiceItem {
  name: string;
  qty: number;
  unitPrice: string;
  currentPrice: string;
  offerPrice: string;
}

/** Invoice wizard: asks company, bill to, items (name, qty, unit price, current price, offer), payment terms. Writes input/invoice/<filename>.md */
export async function runInvoiceWizard(
  rl: readline.Interface,
  config: SealConfig,
  preselectedDepartment?: { slug: string; label: string }
): Promise<string | null> {
  const dept = preselectedDepartment ?? (await pickDepartment(rl));
  const companyName = await ask(rl, "From (Company name)", "Company Name");
  const billTo = await ask(rl, "Bill to (Client / Department)", "");
  const invoiceNumber = await ask(rl, "Invoice number", "INV-001");
  const date = await ask(rl, "Date", new Date().toISOString().slice(0, 10));

  const items: InvoiceItem[] = [];
  let addMore = true;
  while (addMore) {
    console.log(chalk.gray(`  --- Item ${items.length + 1} ---`));
    const name = await ask(rl, "Item name", "");
    if (!name) break;
    const qtyStr = await ask(rl, "Quantity", "1");
    const qty = Math.max(1, parseInt(qtyStr, 10) || 1);
    const unitPrice = await ask(rl, "Unit price", "0");
    const currentPrice = await ask(rl, "Current price (optional, for reference)", "");
    const offerPrice = await ask(rl, "Offer price (optional; if blank, unit price is used)", "");
    items.push({
      name,
      qty,
      unitPrice,
      currentPrice,
      offerPrice: offerPrice || unitPrice,
    });
    const more = await ask(rl, "Add another item? (y/n)", "n");
    addMore = more.toLowerCase().startsWith("y");
  }

  if (items.length === 0) {
    console.log(chalk.yellow("No items added. Cancelled."));
    return null;
  }

  const paymentTerms = await ask(rl, "Payment terms", "Net 30");

  // Build markdown
  const rows = items.map((i) => {
    const price = i.offerPrice || i.unitPrice;
    const amount = (parseFloat(price.replace(/[^0-9.-]/g, "")) || 0) * i.qty;
    const current = i.currentPrice ? ` (current: ${i.currentPrice})` : "";
    return `| ${i.name}${current} | ${i.qty} | ${price} | ${amount.toFixed(2)} |`;
  });
  const total = items.reduce((sum, i) => {
    const price = i.offerPrice || i.unitPrice;
    return sum + (parseFloat(price.replace(/[^0-9.-]/g, "")) || 0) * i.qty;
  }, 0);

  const md = `# Invoice – ${dept.label}

**From:** ${companyName}  
**Invoice #:** ${invoiceNumber}  
**Date:** ${date}

---

## Bill To
${billTo || "[Client / Department Name]"}

## Items

| Description        | Qty | Unit Price | Amount |
|--------------------|-----|------------|--------|
${rows.join("\n")}
| **Total**          |     |            | **${total.toFixed(2)}** |

## Payment Terms
${paymentTerms}

---
*Generated by val-x-seal document wizard. Convert: val-x-seal batch -c invoice -f pdf*
`;

  const inputRoot = getInputDirPath(config);
  const filename = `invoice-${dept.slug}-${date.replace(/-/g, "")}.md`;
  const path = join(inputRoot, "invoice", filename);
  writeFileSync(path, md, "utf-8");
  console.log(chalk.green(`Saved: ${path}`));
  return path;
}

/** Offer letter wizard: position, candidate, start date, compensation, role summary. Writes input/offer-letters/<filename>.md */
export async function runOfferLetterWizard(
  rl: readline.Interface,
  config: SealConfig,
  preselectedDepartment?: { slug: string; label: string }
): Promise<string | null> {
  const dept = preselectedDepartment ?? (await pickDepartment(rl));
  const candidateName = await ask(rl, "Candidate name", "");
  const position = await ask(rl, "Position / Job title", "");
  const startDate = await ask(rl, "Start date", new Date().toISOString().slice(0, 10));
  const compensation = await ask(rl, "Compensation (salary / rate)", "");
  const reportingTo = await ask(rl, "Reporting to", "");
  const roleSummary = await ask(rl, "Role summary (brief)", "");
  const companyName = await ask(rl, "Company name", "Company Name");
  const acceptBy = await ask(rl, "Accept by date", "");

  const md = `# Offer Letter – ${dept.label}

**To:** ${candidateName || "[Candidate Name]"}  
**Position:** ${position || "[Job Title]"}  
**Department:** ${dept.label}  
**Date:** ${new Date().toISOString().slice(0, 10)}

---

We are pleased to offer you the position of **${position || "[Job Title]"}** at ${companyName}.

- **Start date:** ${startDate}
- **Compensation:** ${compensation}
- **Reporting to:** ${reportingTo}

## Role summary
${roleSummary || "[Brief description of responsibilities.]"}

## Confidentiality & IP
By accepting this offer you agree to our standard confidentiality and IP assignment terms.

## Acceptance
${acceptBy ? `Please sign and return by ${acceptBy}.` : "[Please sign and return by [Date].]"}

_________________________  Date: __________  [Candidate]  
_________________________  Date: __________  [Company]

---
*Generated by val-x-seal document wizard. Convert: val-x-seal batch -c offer-letters -f pdf*
`;

  const inputRoot = getInputDirPath(config);
  const filename = `offer-${dept.slug}-${Date.now().toString(36)}.md`;
  const path = join(inputRoot, "offer-letters", filename);
  writeFileSync(path, md, "utf-8");
  console.log(chalk.green(`Saved: ${path}`));
  return path;
}

/** Project tech proposal wizard. Writes input/project-tech-proposal/<filename>.md */
export async function runProjectTechProposalWizard(
  rl: readline.Interface,
  config: SealConfig,
  preselectedDepartment?: { slug: string; label: string }
): Promise<string | null> {
  const dept = preselectedDepartment ?? (await pickDepartment(rl));
  const projectName = await ask(rl, "Project name", "");
  const author = await ask(rl, "Author", "");
  const objective = await ask(rl, "Objective (brief)", "");
  const scope = await ask(rl, "Scope (key deliverables)", "");
  const techStack = await ask(rl, "Tech stack / approach", "");
  const timeline = await ask(rl, "Timeline (e.g. Phase 1: 2 weeks)", "");
  const budgetOutline = await ask(rl, "Budget outline", "");

  const md = `# Project Technical Proposal – ${dept.label}

**Project:** ${projectName || "[Project Name]"}  
**Department:** ${dept.label}  
**Date:** ${new Date().toISOString().slice(0, 10)}  
**Author:** ${author}

---

## 1. Objective
${objective || "[What we want to achieve.]"}

## 2. Scope
${scope || "[Key deliverables and exclusions.]"}

## 3. Technical approach
${techStack || "[Stack, architecture, risks.]"}

## 4. Timeline
${timeline || "[Phases and dates.]"}

## 5. Budget outline
${budgetOutline || "[High-level estimate.]"}

## 6. Approval
_________________________  [Sponsor]  
_________________________  [Technical Lead]

---
*Generated by val-x-seal document wizard. Convert: val-x-seal batch -c project-tech-proposal -f pdf*
`;

  const inputRoot = getInputDirPath(config);
  const filename = `proposal-tech-${dept.slug}-${Date.now().toString(36)}.md`;
  const path = join(inputRoot, "project-tech-proposal", filename);
  writeFileSync(path, md, "utf-8");
  console.log(chalk.green(`Saved: ${path}`));
  return path;
}

/** Project budget proposal wizard. Writes input/project-budget-proposal/<filename>.md */
export async function runProjectBudgetProposalWizard(
  rl: readline.Interface,
  config: SealConfig,
  preselectedDepartment?: { slug: string; label: string }
): Promise<string | null> {
  const dept = preselectedDepartment ?? (await pickDepartment(rl));
  const projectName = await ask(rl, "Project name", "");
  const periodStart = await ask(rl, "Period start", new Date().toISOString().slice(0, 10));
  const periodEnd = await ask(rl, "Period end", "");
  const lineItems: { name: string; qty: string; unitCost: string; total: string }[] = [];
  let addMore = true;
  while (addMore) {
    const name = await ask(rl, "Line item name", "");
    if (!name) break;
    const qty = await ask(rl, "Quantity", "1");
    const unitCost = await ask(rl, "Unit cost", "0");
    const total = (parseFloat(unitCost.replace(/[^0-9.-]/g, "")) || 0) * (parseInt(qty, 10) || 1);
    lineItems.push({ name, qty, unitCost, total: total.toFixed(2) });
    const more = await ask(rl, "Add another line? (y/n)", "n");
    addMore = more.toLowerCase().startsWith("y");
  }

  const totalAmount = lineItems.reduce((s, i) => s + parseFloat(i.total), 0);
  const rows = lineItems.map((i) => `| ${i.name} | ${i.qty} | ${i.unitCost} | ${i.total} |`).join("\n");

  const md = `# Project Budget Proposal – ${dept.label}

**Project:** ${projectName || "[Project Name]"}  
**Department:** ${dept.label}  
**Period:** ${periodStart} – ${periodEnd || "[End date]"}  
**Date:** ${new Date().toISOString().slice(0, 10)}

---

## Summary

| Category     | Amount   |
|--------------|----------|
| Total        | **${totalAmount.toFixed(2)}** |

## Line items

| Item        | Quantity | Unit cost | Total   |
|-------------|----------|-----------|---------|
${rows}

## Approval
_________________________  [Budget owner]  
_________________________  [Finance / Director]

---
*Generated by val-x-seal document wizard. Convert: val-x-seal batch -c project-budget-proposal -f pdf*
`;

  const inputRoot = getInputDirPath(config);
  const filename = `budget-${dept.slug}-${Date.now().toString(36)}.md`;
  const path = join(inputRoot, "project-budget-proposal", filename);
  writeFileSync(path, md, "utf-8");
  console.log(chalk.green(`Saved: ${path}`));
  return path;
}

/** Generic doc wizard: title, optional summary/body; writes input/docs/<dept>-<slug>.md */
export async function runGenericDocWizard(
  rl: readline.Interface,
  config: SealConfig,
  dept: { slug: string; label: string },
  docLabel: string
): Promise<string | null> {
  const title = await ask(rl, "Document title", docLabel);
  const summary = await ask(rl, "Summary (optional)", "");
  const body = await ask(rl, "Body / notes (optional, one line)", "");
  const slug = docLabel.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  const md = `# ${title} – ${dept.label}

**Department:** ${dept.label}  
**Date:** ${new Date().toISOString().slice(0, 10)}

---

## Summary
${summary || "[Brief overview.]"}

## Details
${body || "[Content.]"}

---
*Generated by val-x-seal document wizard. Convert: val-x-seal batch -c docs -f pdf*
`;
  const inputRoot = getInputDirPath(config);
  const filename = `${dept.slug}-${slug}-${Date.now().toString(36)}.md`;
  const path = join(inputRoot, "docs", filename);
  writeFileSync(path, md, "utf-8");
  console.log(chalk.green(`Saved: ${path}`));
  return path;
}

export const DOCUMENT_WIZARD_TYPES = [
  "Invoice (items, unit price, current price, offer)",
  "Offer letter",
  "Project tech proposal",
  "Project budget proposal",
] as const;

/** Sub-categories shown after selecting a department (legacy flat list) */
export const DOCUMENT_SUBCATEGORIES = [
  "invoice",
  "offer-letters",
  "project-tech-proposal",
  "project-budget-proposal",
] as const;

export async function runDocumentWizard(
  rl: readline.Interface,
  config: SealConfig
): Promise<string[] | "ran" | { convert: true; generatedPath: string }> {
  // 1. Department first
  const dept = await pickDepartment(rl);
  // 2. Show this department's 12 sub-categories
  const subs = DEPARTMENT_SUBCATEGORIES[dept.label] ?? [];
  if (subs.length === 0) {
    console.log(chalk.yellow("No sub-categories for this department."));
    return "ran";
  }
  const labels = subs.map((s) => s.label);
  const subChoice = await askChoice(rl, `Sub-category (${dept.label})`, labels);
  const selected = subs.find((s) => s.label === subChoice) ?? subs[0];
  let path: string | null = null;
  switch (selected.wizard) {
    case "invoice":
      path = await runInvoiceWizard(rl, config, dept);
      break;
    case "offer-letter":
      path = await runOfferLetterWizard(rl, config, dept);
      break;
    case "project-tech-proposal":
      path = await runProjectTechProposalWizard(rl, config, dept);
      break;
    case "project-budget-proposal":
      path = await runProjectBudgetProposalWizard(rl, config, dept);
      break;
    case "generic-doc":
      path = await runGenericDocWizard(rl, config, dept, selected.label);
      break;
  }
  if (path) {
    const convert = await ask(rl, "Convert to PDF now? (y/n)", "n");
    if (convert.toLowerCase().startsWith("y")) {
      return { convert: true, generatedPath: path };
    }
    return "ran";
  }
  return "ran";
}
