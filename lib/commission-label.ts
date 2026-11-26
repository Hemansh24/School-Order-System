export function commissionLabel(value: {
  commissionPartyCode?: string | null;
  commissionPartyName?: string | null;
  commissionPbsCode?: string | null;
  commissionOrganisationCode?: string | null;
}) {
  return [value.commissionPartyCode, value.commissionPartyName, value.commissionPbsCode, value.commissionOrganisationCode].filter(Boolean).join(" · ") || "—";
}
