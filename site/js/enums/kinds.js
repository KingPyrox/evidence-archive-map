// Node types and evidence kinds used across the site. One place to change colours and wording.
// Every node type has its own shape as well as its own colour, so the map does not rely on colour alone.
export const NODE_TYPES = {
  case: { label: 'Case (archive folder)', color: '#be123c', symbol: 'roundRect' },
  claim: { label: 'Claim made in the archive', color: '#dc2626', symbol: 'diamond' },
  government: { label: 'Federal government body', color: '#1d4ed8', symbol: 'rect' },
  international: { label: 'International organization', color: '#7c3aed', symbol: 'pin' },
  person: { label: 'Person', color: '#047857', symbol: 'circle' },
  company: { label: 'Company', color: '#ea580c', symbol: 'triangle' },
  program: { label: 'Program, policy or process', color: '#0e7490', symbol: 'emptyDiamond' },
  country: { label: 'Country', color: '#65a30d', symbol: 'emptyTriangle' },
  dataset: { label: 'Dataset or table', color: '#475569', symbol: 'emptyRect' },
  publisher: { label: 'Publisher', color: '#8b8b8b', symbol: 'emptyRoundRect' },
  'lobby-client': { label: 'Lobbying client', color: '#d97706', symbol: 'emptyPin' },
  institution: { label: 'Institution named in lobbying records', color: '#2e90fa', symbol: 'emptyCircle' },
  party: { label: 'Political party or riding association', color: '#c026d3', symbol: 'arrow' },
};

// Kinds of money. The money page shows each kind on its own, because amounts of different kinds
// (one year's budget, a five-year proposal, a contract ceiling) cannot be compared on one scale.
// curated.json sets money_kind on every edge with an amount.
export const MONEY_KINDS = {
  budget: { label: 'One year of federal spending', help: 'Amounts in the Main Estimates, the budget a department is given for one fiscal year.' },
  grant: { label: 'Grants', help: 'Money paid to an organization over the period shown, often several years.' },
  proposal: { label: 'Proposed, not yet spent', help: 'Money a federal budget proposes to spend in future years.' },
  contract: { label: 'Contracts, the most they could be worth', help: 'Announced contract ceilings. The amount actually paid can be lower.' },
  commitment: { label: 'Promised in an announcement', help: 'Money the government said it will give, often over several years. A promise is not a payment.' },
  donation: { label: 'Donations to a political party', help: 'Money one person gave to a party or a riding association, as reported to Elections Canada.' },
};

export const EDGE_KINDS = {
  data: { label: 'From a record', style: 'solid', help: 'A figure or fact copied from an official record: a grant, an Estimates table, a registry entry or an ownership table.' },
  stated: { label: 'Stated in a document', style: 'dashed', help: 'Stated in a document, news release, transcript or slide that is in the archive.' },
  computed: { label: 'Calculated by this site', style: 'dotted', help: 'A comparison or calculation this site made from archive files. The archive itself does not state it.' },
  case: { label: 'Appears in case', style: 'solid', help: 'The item appears in this case folder.' },
};

export const LAYERS = {
  evidence: 'Evidence links',
  lobbying: 'Lobbying: client to institution',
  'lobbying-summary': 'Lobbying: table to institution totals',
  case: 'Case membership',
};

export const TIMELINE_LAYERS = {
  evidence: { label: 'Events in the evidence', color: '#be123c' },
  lobbying: { label: 'Lobbying records', color: '#d97706' },
  video: { label: 'Videos', color: '#1d4ed8' },
  archive: { label: 'Archive case published', color: '#475569' },
};

export const DATASET_COLORS = {
  'dataset:lobby-drones': '#d97706',
  'dataset:lobby-telesat': '#1d4ed8',
  'dataset:lobby-roshel': '#047857',
  'dataset:lobby-stelco': '#7c3aed',
  'dataset:lobby-ecostrat': '#0e7490',
};

// Colours for lobbying tables the archive adds later, in order.
export const DATASET_PALETTE = ['#0e7490', '#be123c', '#65a30d', '#a16207', '#4338ca', '#9d174d'];
