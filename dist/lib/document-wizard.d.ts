/**
 * Interactive document wizards: prompt for fields (invoice items, offer letter, proposals)
 * and write filled .md to input/<category>/. Supports all departments.
 */
import * as readline from "readline";
import type { SealConfig } from "./config.js";
/** Invoice wizard: asks company, bill to, items (name, qty, unit price, current price, offer), payment terms. Writes input/invoice/<filename>.md */
export declare function runInvoiceWizard(rl: readline.Interface, config: SealConfig, preselectedDepartment?: {
    slug: string;
    label: string;
}): Promise<string | null>;
/** Offer letter wizard: position, candidate, start date, compensation, role summary. Writes input/offer-letters/<filename>.md */
export declare function runOfferLetterWizard(rl: readline.Interface, config: SealConfig, preselectedDepartment?: {
    slug: string;
    label: string;
}): Promise<string | null>;
/** Project tech proposal wizard. Writes input/project-tech-proposal/<filename>.md */
export declare function runProjectTechProposalWizard(rl: readline.Interface, config: SealConfig, preselectedDepartment?: {
    slug: string;
    label: string;
}): Promise<string | null>;
/** Project budget proposal wizard. Writes input/project-budget-proposal/<filename>.md */
export declare function runProjectBudgetProposalWizard(rl: readline.Interface, config: SealConfig, preselectedDepartment?: {
    slug: string;
    label: string;
}): Promise<string | null>;
/** Generic doc wizard: title, optional summary/body; writes input/docs/<dept>-<slug>.md */
export declare function runGenericDocWizard(rl: readline.Interface, config: SealConfig, dept: {
    slug: string;
    label: string;
}, docLabel: string): Promise<string | null>;
export declare const DOCUMENT_WIZARD_TYPES: readonly ["Invoice (items, unit price, current price, offer)", "Offer letter", "Project tech proposal", "Project budget proposal"];
/** Sub-categories shown after selecting a department (legacy flat list) */
export declare const DOCUMENT_SUBCATEGORIES: readonly ["invoice", "offer-letters", "project-tech-proposal", "project-budget-proposal"];
export declare function runDocumentWizard(rl: readline.Interface, config: SealConfig): Promise<string[] | "ran" | {
    convert: true;
    generatedPath: string;
}>;
//# sourceMappingURL=document-wizard.d.ts.map