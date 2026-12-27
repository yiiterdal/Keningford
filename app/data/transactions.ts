export type TransactionType = 'M&A' | 'Capital Raising' | 'Strategic Advisory' | 'Restructuring';

export interface TransactionDetails {
  overview: string;
  highlights: string[];
  role?: string;
}

export interface Transaction {
  clientType: string;
  type: TransactionType;
  sector: string;
  description: string;
  value: string;
  valueLabel: string;
  details?: TransactionDetails;
}

const transactionRecords: Transaction[] = [
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Technology',
    description: 'Technology Platform',
    value: '$800M',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side advisory for a mission-critical technology platform serving mid-market enterprises in regulated industries.',
      highlights: [
        'Competitive process with strategic and financial buyer outreach across North America and Europe',
        'Management presentations, data room preparation, and negotiation of economic terms',
        'Closed at a premium valuation relative to sector comparables',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Vertical Software Platform',
    value: '$150M',
    valueLabel: 'Growth Equity',
    details: {
      overview:
        'Growth equity financing for a vertical software platform with strong recurring revenue and net retention above 115%.',
      highlights: [
        'Targeted six-month process engaging a select group of institutional growth equity investors',
        'Positioning of equity story, investor materials, and management presentations',
        'Competitive tension among three finalist investors; founder alignment preserved through rolled equity',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Real Estate',
    description: 'Real Estate Portfolio',
    value: '$500M',
    valueLabel: 'Total Financing',
    details: {
      overview:
        'Debt refinancing for a diversified real estate portfolio seeking improved liquidity and covenant headroom.',
      highlights: [
        'Extended weighted average maturity and reduced near-term amortization burden',
        'Improved covenant flexibility to support ongoing acquisitions and capex',
        'Syndication across relationship and institutional lenders',
      ],
      role: 'Debt advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Healthcare',
    description: 'Healthcare Services Platform',
    value: '$800M',
    valueLabel: 'Purchase Price',
    details: {
      overview:
        'Sell-side M&A for a multi-site healthcare services platform with outpatient and physician services exposure.',
      highlights: [
        'Identification and outreach to strategic acquirers and financial sponsors',
        'Quality-of-earnings coordination and payer mix analysis ahead of launch',
        'Premium outcome through disciplined timing and buyer tension',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Energy',
    description: 'Energy Technology Platform',
    value: 'Confidential',
    valueLabel: 'Capital Raise',
    details: {
      overview:
        'Active capital raise for a confidential energy technology platform commercializing conservation and usage-visibility software for residential utility customers.',
      highlights: [
        'Patent-protected metering and in-home display IP across multiple jurisdictions',
        'Recurring-revenue licensing model aimed at utility distribution channels',
        'Client identity and raise size remain confidential',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Biotech Platform',
    value: 'Confidential',
    valueLabel: 'Capital Raise',
    details: {
      overview:
        'Active cross-border capital raise for a confidential biotech platform developing dual-output sustainable materials and aviation fuel from a non-edible feedstock.',
      highlights: [
        'Dual-output process addressing industrial materials and sustainable aviation fuel',
        'Cross-border SPV structuring with government co-funding support',
        'Client identity and raise size remain confidential',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Strategic Advisory',
    sector: 'Consumer',
    description: 'Consumer Platform',
    value: 'Confidential',
    valueLabel: 'Strategic Review',
    details: {
      overview:
        'Strategic alternatives assessment for a consumer platform evaluating growth capital, M&A, and partial liquidity options.',
      highlights: [
        'Valuation benchmarking and scenario analysis across strategic and financial buyer universes',
        'Board materials on capital structure trade-offs and timing considerations',
        'Confidential outreach to a targeted set of counterparties',
      ],
      role: 'Strategic advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Restructuring',
    sector: 'Industrial',
    description: 'Industrial Manufacturer',
    value: 'Confidential',
    valueLabel: 'Recapitalization',
    details: {
      overview:
        'Liability management and recapitalization advisory for an industrial manufacturer facing cyclical demand and covenant pressure.',
      highlights: [
        'Assessment of in-court and out-of-court restructuring alternatives',
        'Negotiation with lenders on amended terms and liquidity facilities',
        'Stakeholder alignment across sponsors, management, and creditor groups',
      ],
      role: 'Restructuring advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Healthcare',
    description: 'Outpatient Facilities Platform',
    value: 'Undisclosed',
    valueLabel: 'Growth Equity',
    details: {
      overview:
        'Growth equity and add-on financing for an outpatient facilities platform consolidating complementary sites.',
      highlights: [
        'Investor materials on site economics, payer mix, and integration capacity',
        'Outreach to healthcare-focused growth equity investors and strategic partners',
        'Financing structured to support further acquisitions',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Healthcare',
    description: 'Behavioral Health Platform',
    value: 'Confidential',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side advisory for a behavioral health platform in a process with strategic buyer competition.',
      highlights: [
        'Buyer mapping across strategic acquirers and financial sponsors',
        'Positioning of clinical footprint, referral sources, and growth capacity',
        'Management presentations and negotiation of transaction terms',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Healthcare',
    description: 'Healthcare Services Refinancing',
    value: 'Confidential',
    valueLabel: 'Debt Advisory',
    details: {
      overview:
        'Debt advisory for a multi-site healthcare services platform evaluating refinancing options and covenant flexibility ahead of growth acquisitions.',
      highlights: [
        'Review of existing facilities, covenants, and near-term amortization',
        'Lender discussions on refinancing structure and acquisition capacity',
        'Client identity and financing size remain confidential',
      ],
      role: 'Debt advisory',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Therapeutics Company',
    value: 'Undisclosed',
    valueLabel: 'Series B',
    details: {
      overview:
        'Institutional Series B process for a growth-stage therapeutics company preparing for the next development milestones.',
      highlights: [
        'Investor mapping across specialist healthcare funds and strategic capital',
        'Materials covering the regulatory path, capital plan, and use of proceeds',
        'Process coordination through investor meetings and term discussions',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Strategic Advisory',
    sector: 'Biotech',
    description: 'Life Sciences Tools Business',
    value: 'Undisclosed',
    valueLabel: 'Strategic Investment',
    details: {
      overview:
        'Strategic partnership and minority investment process for a life sciences tools business.',
      highlights: [
        'Counterparty mapping across strategic partners and specialist investors',
        'Assessment of partnership structure alongside a minority equity investment',
        'Support on process materials, meetings, and commercial terms',
      ],
      role: 'Strategic advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Energy',
    description: 'Renewable Energy Platform',
    value: 'Undisclosed',
    valueLabel: 'Project Financing',
    details: {
      overview:
        'Senior debt and project financing for a renewable energy platform with contracted cash flows.',
      highlights: [
        'Financing materials on asset quality, offtake, and execution risk',
        'Outreach to infrastructure lenders and credit funds',
        'Structuring support through term discussions and lender diligence',
      ],
      role: 'Debt advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Energy',
    description: 'Energy Infrastructure Carve-Out',
    value: 'Undisclosed',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side advisory for an energy infrastructure carve-out separated from a larger operating group.',
      highlights: [
        'Preparation of standalone financials and separation materials',
        'Outreach to infrastructure funds and strategic buyers',
        'Process management through diligence and negotiation',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Workflow Software Company',
    value: 'Undisclosed',
    valueLabel: 'Minority Recapitalization',
    details: {
      overview:
        'Minority recapitalization for a workflow software company seeking growth capital while preserving founder control.',
      highlights: [
        'Positioning of retention, workflow depth, and capital needs',
        'Targeted outreach to growth equity and minority investors',
        'Negotiation support on valuation, governance, and liquidity terms',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Industrial',
    description: 'Business Services Platform',
    value: 'Undisclosed',
    valueLabel: 'Acquisition Financing',
    details: {
      overview:
        'Add-on acquisition financing for a business services platform pursuing tuck-in growth.',
      highlights: [
        'Financing case for the target, synergies, and combined leverage',
        'Discussions with existing and new lenders on facility capacity',
        'Coordination with the sponsor on timing and closing conditions',
      ],
      role: 'Debt advisory',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Industrial',
    description: 'Specialty Manufacturer',
    value: 'Undisclosed',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side process for a specialty manufacturer evaluating a sale to strategic or financial buyers.',
      highlights: [
        'Preparation of the equity story, information memorandum, and data room',
        'Outreach across strategic buyers and industrial sponsors',
        'Management meetings, diligence support, and negotiation of terms',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Specialty Finance Platform',
    value: 'Undisclosed',
    valueLabel: 'Growth Equity',
    details: {
      overview:
        'Growth equity round for a specialty finance platform seeking institutional capital to scale origination.',
      highlights: [
        'Investor materials on underwriting, funding sources, and regulatory structure',
        'Outreach to specialist financial-services investors',
        'Process support through meetings, diligence, and term discussions',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Strategic Advisory',
    sector: 'Financial Services',
    description: 'Fintech Infrastructure',
    value: 'Confidential',
    valueLabel: 'Strategic Partnership',
    details: {
      overview:
        'Strategic partnership process for a fintech infrastructure business evaluating distribution and technology counterparties.',
      highlights: [
        'Counterparty mapping across banks, processors, and strategic investors',
        'Assessment of partnership structures against a full sale',
        'Confidential outreach and support through commercial discussions',
      ],
      role: 'Strategic advisory',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Energy',
    description: 'Transition Technology Company',
    value: 'Undisclosed',
    valueLabel: 'Series B',
    details: {
      overview:
        'Series B growth equity process for a transition technology company scaling commercial deployment.',
      highlights: [
        'Investor materials on technology readiness, customer pipeline, and use of proceeds',
        'Outreach to energy-transition and growth equity investors',
        'Process support through meetings, diligence, and term discussions',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Asset Manager',
    value: 'Confidential',
    valueLabel: 'Fund Placement',
    details: {
      overview:
        'Fund placement and anchor strategy for an asset manager raising institutional capital for a differentiated strategy.',
      highlights: [
        'Investor mapping across institutions, family offices, and anchor prospects',
        'Materials covering strategy, track record presentation, and terms',
        'Client identity and raise size remain confidential',
      ],
      role: 'Capital raise advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Real Estate',
    description: 'Real Estate Services Business',
    value: 'Undisclosed',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side advisory for a real estate services business evaluating a sale to strategic or financial buyers.',
      highlights: [
        'Preparation of financial materials and the buyer universe',
        'Outreach to strategic acquirers and real estate investors',
        'Management meetings, diligence support, and negotiation of terms',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'M&A',
    sector: 'Consumer',
    description: 'Consumer Brand',
    value: 'Confidential',
    valueLabel: 'Enterprise Value',
    details: {
      overview:
        'Sell-side process for a consumer brand considering a sale while assessing partial liquidity alternatives.',
      highlights: [
        'Positioning of brand, distribution, and margin profile for buyers',
        'Confidential outreach to strategic acquirers and consumer sponsors',
        'Support through management presentations and transaction terms',
      ],
      role: 'Exclusive financial advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Facility Digital-Twin Software',
    value: '$10M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for a facility digital-twin software company in California. Principal experience, October 2025.',
      highlights: [
        'Total transaction size $10.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Consumer',
    description: 'Electric Motorcycle Company',
    value: '$5M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for an electric motorcycle company in Indonesia. Principal experience, September 2025.',
      highlights: [
        'Total transaction size $5.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Voice AI Platform',
    value: '$23.8M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for a voice AI platform for enterprise workflows. Principal experience, July 2025.',
      highlights: [
        'Total transaction size $23.8M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Biometric Payment Cards',
    value: '$8.5M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for a biometric payment card company in Denmark. Principal experience, July 2025.',
      highlights: [
        'Total transaction size $8.5M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Healthcare',
    description: 'AI Skin-Health Platform',
    value: '$12.5M',
    valueLabel: 'Series Financing',
    details: {
      overview: 'Series financing for an AI skin-health platform. Principal experience, June 2025.',
      highlights: [
        'Total transaction size $12.5M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Consumer',
    description: 'Interactive Content Platform',
    value: '$20M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for an interactive content platform in San Francisco. Principal experience, April 2025.',
      highlights: [
        'Total transaction size $20.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Bio-Based Materials Company',
    value: '$50M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview: 'Venture growth round for a bio-based materials company. Principal experience, March 2025.',
      highlights: [
        'Total transaction size $50.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'AI Application Security',
    value: '$5M',
    valueLabel: 'Growth Equity',
    details: {
      overview:
        'Growth equity round for an AI application security company in Singapore. Principal experience, March 2025.',
      highlights: [
        'Total transaction size $5.0M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'AI Financial Analytics',
    value: '$10M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for an AI financial analytics company in Montreal. Principal experience, October 2024.',
      highlights: [
        'Total transaction size $10.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Livestock Data Technology',
    value: '$15M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for a livestock data technology company in Australia. Principal experience, October 2024.',
      highlights: [
        'Total transaction size $15.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Oncology Real-World Data',
    value: '$5M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for an oncology real-world data company in Boston. Principal experience, August 2024.',
      highlights: [
        'Total transaction size $5.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Healthcare',
    description: 'Prostate MRI Platform',
    value: '$60.6M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview: 'Venture growth round for an MRI imaging company focused on prostate care. Principal experience, July 2024.',
      highlights: [
        'Total transaction size $60.6M, not capital placed by the adviser',
        'Role: Lead arranger',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Lead arranger',
    },
  },
  {
    clientType: 'Operating Business',
    type: 'Capital Raising',
    sector: 'Industrial',
    description: 'Gold and Copper Mining',
    value: '$80M',
    valueLabel: 'Project Financing',
    details: {
      overview: 'Project financing for a gold and copper mining company in Canada. Principal experience.',
      highlights: [
        'Total transaction size $80.0M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Plasma Therapeutics',
    value: '$36.5M',
    valueLabel: 'Growth Equity',
    details: {
      overview: 'Growth equity financing for a plasma therapeutics company in Australia. Principal experience.',
      highlights: [
        'Total transaction size $36.5M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Two-Wheeler Finance',
    value: '$36M',
    valueLabel: 'Growth Financing',
    details: {
      overview: 'Growth financing for a two-wheeler finance company in India. Principal experience.',
      highlights: [
        'Total transaction size $36.0M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'AI Video Platform',
    value: '$25M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview:
        'Venture growth round for an AI video and virtual placement company in California. Principal experience.',
      highlights: [
        'Total transaction size $25.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Employee-Benefits Fintech',
    value: '$10M',
    valueLabel: 'Debt Financing',
    details: {
      overview: 'Debt financing for an employee-benefits fintech company in Indonesia. Principal experience.',
      highlights: [
        'Total transaction size $10.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Energy',
    description: 'Direct Lithium Extraction',
    value: '$10M',
    valueLabel: 'Venture Growth Round',
    details: {
      overview: 'Venture growth round for a direct lithium extraction company in Israel. Principal experience.',
      highlights: [
        'Total transaction size $10.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Technology',
    description: 'Enterprise IT Services',
    value: '$7M',
    valueLabel: 'Seed Financing',
    details: {
      overview: 'Seed financing for an enterprise IT services company in California. Principal experience.',
      highlights: [
        'Total transaction size $7.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Financial Services',
    description: 'Consumer Credit Platform',
    value: '$5M',
    valueLabel: 'Debt Financing',
    details: {
      overview: 'Debt financing for a consumer credit platform in Nigeria. Principal experience.',
      highlights: [
        'Total transaction size $5.0M, not capital placed by the adviser',
        'Role: Placement agent',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Placement agent',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Industrial',
    description: 'Industrial Inkjet Systems',
    value: '$5M',
    valueLabel: 'Angel Financing',
    details: {
      overview: 'Angel financing for an industrial inkjet systems company in Germany. Principal experience.',
      highlights: [
        'Total transaction size $5.0M, not capital placed by the adviser',
        'Role: Advisor',
        'Completed at a prior firm; not a Keningford Partners transaction',
      ],
      role: 'Advisor',
    },
  },
  {
    clientType: 'Growth Company',
    type: 'Capital Raising',
    sector: 'Biotech',
    description: 'Biotechnology Series F',
    value: '$78.8M',
    valueLabel: 'Series F',
    details: {
      overview: 'Series F financing for a biotechnology company. Principal experience, September 2026.',
      highlights: [
        'Total transaction size $78.8M, not capital placed by the adviser',
        'Role: Advisor',
        'Client identity remains confidential',
      ],
      role: 'Advisor',
    },
  },
];

function publishedSizeMillions(value: string): number | null {
  const match = value.match(/^\$([0-9]+(?:\.[0-9]+)?)M$/);
  return match ? Number(match[1]) : null;
}

export const transactions: Transaction[] = [...transactionRecords].sort((left, right) => {
  const leftSize = publishedSizeMillions(left.value);
  const rightSize = publishedSizeMillions(right.value);

  if (leftSize !== null && rightSize !== null) return rightSize - leftSize;
  if (leftSize !== null) return -1;
  if (rightSize !== null) return 1;
  return 0;
});

export const transactionSectors = [
  'All',
  ...Array.from(new Set(transactions.map((transaction) => transaction.sector))),
];

export const transactionDealTypes = [
  'All',
  ...Array.from(new Set(transactions.map((transaction) => transaction.type))),
];
