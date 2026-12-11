/** Funding institution roles (PRD §3.2.3). */
export const INSTITUTION_ROLES = [
  'institution_admin',
  'funding_officer',
  'application_reviewer',
  'institution_analyst',
] as const;

/** Fundora 4.0 admin roles (D-04, F-08). */
export const FUNDORA_ROLES = ['super_admin', 'compliance_auditor', 'fundora_analyst'] as const;

export const SME_ROLES = ['sme_owner'] as const;

export type InstitutionRole = (typeof INSTITUTION_ROLES)[number];
export type FundoraRole = (typeof FUNDORA_ROLES)[number];
export type SmeRole = (typeof SME_ROLES)[number];
export type Role = InstitutionRole | FundoraRole | SmeRole;
