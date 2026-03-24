#!/usr/bin/env node
/**
 * Generate basic company document templates in input/<category>/.
 * Categories: slides, sheets, docs, books, offer-letters, project-tech-proposal, project-budget-proposal, invoice.
 * Departments: Operations, Engineering, Marketing & PR, Finance & Legal, Founder/Director, Product.
 * Usage: node scripts/generate-templates.js [--input-dir name] [--overwrite]
 */
import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const TEMPLATE_CATEGORIES = [
  "slides",
  "sheets",
  "docs",
  "books",
  "offer-letters",
  "project-tech-proposal",
  "project-budget-proposal",
  "invoice",
];

const DEPARTMENTS = [
  { slug: "operations", label: "Operations" },
  { slug: "engineering", label: "Engineering" },
  { slug: "marketing-pr", label: "Marketing & PR" },
  { slug: "finance-legal", label: "Finance & Legal" },
  { slug: "founder-director", label: "Founder/Director" },
  { slug: "product", label: "Product" },
];

function parseArgs() {
  const args = process.argv.slice(2);
  let inputDir = "input";
  let overwrite = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--input-dir" && args[i + 1]) inputDir = args[++i];
    else if (args[i] === "--overwrite") overwrite = true;
  }
  return { inputDir, overwrite };
}

// --------------- Template content builders ---------------

function invoiceMd(dept) {
  return `# Invoice – ${dept.label}

**From:** [Company Name]  
**Invoice #:** [INV-001]  
**Date:** [Date]

---

## Bill To
[Client / Department Name]  
[Address]

## Items

| Description        | Qty | Unit Price | Amount |
|--------------------|-----|------------|--------|
| [Item 1]           | 1   | [Amount]   | [Amount] |
| [Item 2]           | 1   | [Amount]   | [Amount] |
| **Total**          |     |            | **[Total]** |

## Payment Terms
[Net 30 / Due on receipt / etc.]

---
*Generated from input/invoice/. Convert with: val-x-seal batch -c invoice -f pdf*
`;
}

function offerLetterMd(dept) {
  return `# Offer Letter – ${dept.label}

**To:** [Candidate Name]  
**Position:** [Job Title]  
**Department:** ${dept.label}  
**Date:** [Date]

---

We are pleased to offer you the position of **[Job Title]** at [Company Name].

- **Start date:** [Date]
- **Compensation:** [Salary / rate]
- **Reporting to:** [Manager / Role]

## Role summary
[Brief description of responsibilities and expectations.]

## Confidentiality & IP
By accepting this offer you agree to our standard confidentiality and IP assignment terms.

## Acceptance
Please sign and return by [Date].

_________________________  Date: __________  [Candidate]  
_________________________  Date: __________  [Company]

---
*Generated from input/offer-letters/. Convert with: val-x-seal batch -c offer-letters -f pdf*
`;
}

function projectTechProposalMd(dept) {
  return `# Project Technical Proposal – ${dept.label}

**Project:** [Project Name]  
**Department:** ${dept.label}  
**Date:** [Date]  
**Author:** [Name]

---

## 1. Objective
[What we want to achieve.]

## 2. Scope
- In scope: [Key deliverables]
- Out of scope: [Exclusions]

## 3. Technical approach
- Stack / tools: [Technologies]
- Architecture: [High-level description]
- Risks & mitigations: [Brief list]

## 4. Timeline
| Phase   | Duration | End date   |
|---------|----------|------------|
| [Phase 1] | [X weeks] | [Date]   |
| [Phase 2] | [X weeks] | [Date]   |

## 5. Budget outline
[High-level cost / resource estimate.]

## 6. Approval
_________________________  [Sponsor]  
_________________________  [Technical Lead]

---
*Generated from input/project-tech-proposal/. Convert with: val-x-seal batch -c project-tech-proposal -f pdf*
`;
}

function projectBudgetProposalMd(dept) {
  return `# Project Budget Proposal – ${dept.label}

**Project:** [Project Name]  
**Department:** ${dept.label}  
**Period:** [Start date] – [End date]  
**Date:** [Date]

---

## Summary

| Category     | Amount   |
|--------------|----------|
| [Labour]     | [Amount] |
| [Software]   | [Amount] |
| [Other]      | [Amount] |
| **Total**    | **[Total]** |

## Line items

| Item        | Quantity | Unit cost | Total   |
|-------------|----------|-----------|---------|
| [Item 1]    | 1        | [X]       | [X]     |
| [Item 2]    | 1        | [X]       | [X]     |

## Approval
_________________________  [Budget owner]  
_________________________  [Finance / Director]

---
*Generated from input/project-budget-proposal/. Convert with: val-x-seal batch -c project-budget-proposal -f pdf*
`;
}

const slidesMd = `# [Presentation Title]

---

## Slide 1 – [Topic]
- Point one
- Point two
- Point three

---

## Slide 2 – [Topic]
- Key message
- Supporting detail

---

## Slide 3 – Next steps / Summary
- [Action 1]
- [Action 2]

---
*Generated from input/slides/. Convert with: val-x-seal batch -c slides -f pdf*
`;

const sheetsMd = `# [Sheet / Dataset Title]

## Purpose
[Brief description of this sheet or report.]

## Key fields / columns
| Field    | Description   |
|----------|---------------|
| [Field 1] | [Description] |
| [Field 2] | [Description] |

## Notes
[Assumptions, data source, update frequency.]

---
*Generated from input/sheets/. Convert with: val-x-seal batch -c sheets -f pdf*
`;

const docsMd = `# [Document Title]

**To:** [Recipients]  
**From:** [Author / Department]  
**Date:** [Date]  
**Re:** [Subject]

---

## Summary
[Brief overview.]

## Background
[Context and rationale.]

## Details / Discussion
[Main content.]

## Conclusion / Next steps
[Actions and decisions.]

---
*Generated from input/docs/. Convert with: val-x-seal batch -c docs -f pdf*
`;

const booksMd = `# [Book / Long-form Title]

**Author:** [Name]  
**Version:** [Date or v1.0]

---

## Chapter 1 – [Title]
[Content outline or draft.]

## Chapter 2 – [Title]
[Content outline or draft.]

## Chapter 3 – [Title]
[Content outline or draft.]

---
*Generated from input/books/. Convert with: val-x-seal batch -c books -f pdf*
`;

// --------------- Main ---------------

function main() {
  const { inputDir, overwrite } = parseArgs();
  const inputRoot = join(ROOT, inputDir);
  if (!existsSync(inputRoot)) mkdirSync(inputRoot, { recursive: true });

  const departmentCategories = ["invoice", "offer-letters", "project-tech-proposal", "project-budget-proposal"];
  const genericCategories = [
    { dir: "slides", content: slidesMd, filename: "template.md" },
    { dir: "sheets", content: sheetsMd, filename: "template.md" },
    { dir: "docs", content: docsMd, filename: "template.md" },
    { dir: "books", content: booksMd, filename: "template.md" },
  ];

  let created = 0;
  for (const dir of TEMPLATE_CATEGORIES) {
    const catPath = join(inputRoot, dir);
    if (!existsSync(catPath)) mkdirSync(catPath, { recursive: true });
  }

  for (const cat of departmentCategories) {
    const catPath = join(inputRoot, cat);
    const contentFn = cat === "invoice" ? invoiceMd : cat === "offer-letters" ? offerLetterMd : cat === "project-tech-proposal" ? projectTechProposalMd : projectBudgetProposalMd;
    for (const dept of DEPARTMENTS) {
      const filename = `${dept.slug}.md`;
      const path = join(catPath, filename);
      if (existsSync(path) && !overwrite) continue;
      writeFileSync(path, contentFn(dept), "utf-8");
      created++;
      console.log(`  ${cat}/${filename}`);
    }
  }

  for (const { dir, content, filename } of genericCategories) {
    const path = join(inputRoot, dir, filename);
    if (existsSync(path) && !overwrite) continue;
    writeFileSync(path, content, "utf-8");
    created++;
    console.log(`  ${dir}/${filename}`);
  }

  console.log(`\nGenerated ${created} template(s) under ${inputDir}/. Departments: Operations, Engineering, Marketing & PR, Finance & Legal, Founder/Director, Product.`);
  console.log("Run val-x-seal batch or use the interactive menu to convert to PDF/DOCX.");
}

main();
