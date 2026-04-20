/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */

export interface Applicant {
  id: string;
  name: string;
  experience: number;
  stack: string;
  score: number;
  jurisdiction: Jurisdiction;
  status: 'screening' | 'vetted' | 'interview' | 'hired' | 'rejected';
  vNIN?: string;
  sovereignId?: string;
}

export interface Skill {
  name: string;
  score: number;
  version: string; // e.g., "v2026.1"
}

export type Jurisdiction = 'NG' | 'UK' | 'UAE' | 'USA' | 'CANADA' | 'SOUTH_AFRICA' | 'CHINA' | 'INDIA' | 'OCEANIA' | 'ETHIOPIA' | 'KENYA' | 'GHANA' | 'RWANDA' | 'EGYPT' | 'BRAZIL' | 'USA_TEXAS' | 'UNIVERSAL' | 'SINGAPORE' | 'NIGERIA' | 'EU';

export class SovereignResidencyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SovereignResidencyError';
  }
}

export type SovereignLocale = 'NG' | 'GH' | 'KE';

export interface EconomicZone {
  id: SovereignLocale;
  name: string;
  taxRate: number;
  operationalCostIndex: number;
}

export interface ForensicRecovery {
  amount: number;
  source: string;
}

export interface Scenario {
  type: 'CONTRACT_LOSS' | 'NAIRA_FLUCTUATION';
  impact: number;
}

export interface ComplianceHash {
  hash: string;
  timestamp: number;
  standards: string[];
}

export interface LiquidityForecast {
  gapProbability: number; // 0-1
  forecastedGapDate: string;
  recommendation: 'STABLE' | 'SALES_SPRINT' | 'CRITICAL_ACTION';
}

export interface FraudAlert {
  type: 'CREDENTIAL_DRIFT' | 'BEHAVIORAL_DRIFT' | 'TRANSACTION_LEAK';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  message: string;
  timestamp: number;
}

export type GlobalCurrency = 'LOCAL' | 'USD' | 'GBP' | 'EUR' | 'BRICS_UNIT' | 'cNGN' | 'INR' | 'AED';
export type UserTier = 'ENTERPRISE' | 'MSME' | 'HOUSEHOLD' | 'RETIREE' | 'GOVERNMENT' | 'CONGLOMERATE' | 'MNO' | 'GRANT_AUDITOR' | 'GLOBAL_SOVEREIGN' | 'US_INVESTOR';

export type UIMode = 'PREMIUM' | 'LITE';

export interface GroundingUpdate {
  id: string;
  source: 'NRS' | 'CBN' | 'SEC' | 'NITDA' | 'COREN';
  title: string;
  impact: string;
  timestamp: number;
  status: 'ACTIVE' | 'MONITORING';
}

export interface PillarStatus {
  id: number;
  name: string;
  code: string;
  integrity: number;
  status: 'OPTIMAL' | 'DRIFT' | 'UPGRADING';
}

export interface StabilityPulse {
  latency: number;
  uiMode: UIMode;
  isNetworkThrottled: boolean;
  lastAttackDetection?: string;
}

export interface ReplayTestResult {
  totalAttempts: number;
  successfulRejections: number;
  userIpFlagged: boolean;
  vaultIntegrityScore: number;
  success?: boolean;
  rejectionRate?: number;
}

export interface RASPStatus {
  isRooted: boolean;
  isHooked: boolean;
  integrityHash: string;
  lastAudit: number;
  threatLevel: 'SAFE' | 'COMPROMISED' | 'INCIDENT_ACTIVE';
}

export interface HardwareKeyMetadata {
  enclaveType: 'SECURE_ENCLAVE' | 'TEE_TRUST_ZONE' | 'SOFTWARE_FALLBACK';
  keyID: string;
  isHardwareBacked: boolean;
}

export interface PanicProfile {
  isActive: boolean;
  decoyBalance: number;
  duressSignalSent: boolean;
  lastGpsCoordinate?: { lat: number; lng: number };
  currency?: string;
  accountType?: string;
  lastTransaction?: string;
}

export interface SovereignAuthProfile {
  profileType: 'PRIMARY' | 'DECOY';
  mauSignID: string;
  hardwareReference: HardwareKeyMetadata;
  panicStatus: PanicProfile;
}

export interface JurisdictionalFirewall {
  status: 'ACTIVE' | 'ISOLATED' | 'BREACHED';
  logicTunnelId: string;
  crossBorderControl: boolean;
  cloudActNeutralizer: boolean;
}

export interface USMarketEntry {
  fortressLocation: 'TEXAS_INDEPENDENT_GRID';
  regulatoryBuffer: string;
  investorPortalStatus: 'LIVE' | 'PROVISIONING';
  federalCanaryStatus: 'NOMINAL' | 'REQUEST_DETECTED';
}

export interface BlueprintStep {
  year: number;
  phase: string;
  jurisdictions: Jurisdiction[];
  milestones: string[];
  revenueTargetUsd: number;
  status: 'PLANNED' | 'ACTIVE' | 'RATIFIED';
}

export interface ComplianceShard {
  jurisdiction: Jurisdiction;
  regulation: string;
  forensicLogic: string;
  dataResidencyRule: string;
}

export interface SpendAuthResult {
  authorized: boolean;
  reason?: string;
  provisionRef?: string;
  chronosTimestamp: number;
  logicHash: string;
}

export interface BankForensicReport {
  id: string;
  timestamp: number;
  entityName: string;
  totalRecoverable: number;
  discrepancies: Array<{
    id: string;
    type: 'EXCESS_FEE' | 'FRAUD' | 'UNAUTHORIZED_DEDUCTION' | 'INTEREST_MISCALCULATION';
    description: string;
    amount: number;
    regulatoryCitation: string;
  }>;
  sha256Hash: string;
  status: 'DRAFT' | 'CERTIFIED' | 'RECLAIMED';
}

export interface HunterDiscrepancy {
  id: string;
  entity: string;
  sector: 'OIL_GAS' | 'MINING' | 'VAT' | 'ROYALTY';
  expectedPayment: number;
  actualPayment: number;
  discrepancy: number;
  evidenceHash: string;
  status: 'IDENTIFIED' | 'VERIFIED' | 'RECLAIMED';
}

export interface BankAuditArtifact {
  timestamp: number;
  ledger: any[];
  totalRecoverable: number;
  bootstrappingAdvisory: string;
  recoveryFlowMermaid: string;
  integrityHash: string;
  classification?: ASI_Threat_Level;
  benfordAnalysis?: Array<{ digit: number; actual: number; expected: number }>;
  graphConnectivityScore?: number;
}

export interface PerformanceScorecard {
  period: string;
  entity: string;
  summary: string;
  ugaHeartCheck: any;
  moduleUpdates: any[];
  riskAssessment: any[];
  directive: string;
}

export type Role = 'ADMIN' | 'ARCHITECT' | 'DEVELOPER' | 'VIEWER';

export interface UserProfile {
  name: string;
  email: string;
  organization: string;
  position: string;
  tier: UserTier;
  id: string;
  isArchitect?: boolean;
  status?: string;
  isWhitelisted?: boolean;
  isNINVerified?: boolean;
  role: Role;
  permissions: string[];
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  target: string;
  timestamp: number;
  details: string;
  role: Role;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface AuditResult {
  summary: any;
  iso20022Xml: string;
  nodeSignature: string;
  scorecard?: any;
  ugaReports?: any[];
  forecasts?: any[];
  masterBudget?: any;
  varianceHub?: any[];
}

export interface AScopeVortexArtifact {
  timestamp: number;
  vortexNodes: any[];
  shadowForecast: any[];
  chronosDirective: string;
  otaBuildings?: any[];
}

export interface ChatMessage {
  id: string;
  role: string;
  content: string;
  timestamp: number;
  attachment?: {
    name: string;
    type: string;
    data: string;
  };
  sources?: { uri: string; title: string }[];
}

export interface AuditItem {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: string;
  refId?: string;
}

export interface ReadinessAuditResult {
  score: number;
  status: string;
  findings: string[];
}

export interface UGAArtifact {
  type: string;
  standard: string;
  consolidated: boolean;
  entityName: string;
  forensicScan: {
    integrityScore: number;
  };
  payload: string;
  gates: Array<{
    label: string;
    status: string;
    standard: string;
  }>;
  kpis?: {
    liquidityRatio: number;
    esgScore: number;
    burnRate: number;
  };
}

export type ReportFormat = 'PDF' | 'CSV' | 'ISO20022';
export type AccountingStandard = 'IFRS' | 'IPSAS' | 'GAAP' | 'IFRS/IPSAS Parallel';

export interface BudgetTemplate {
  year: number;
  standard: string;
  revenuePillars: Array<{ category: string; q1: number; q2: number; q3: number; q4: number }>;
  expenditureNodes: Array<{ node: string; logic: string; targetPct: number; forensicScanEnabled: boolean }>;
}

export interface VarianceReport {
  period: string;
  category: string;
  budgeted: number;
  actual: number;
  varianceAmount: number;
  variancePct: number;
  type: 'ADVERSE' | 'FAVORABLE';
  forensicTriggered: boolean;
}

export interface ContractVettingResult {
  integrityScore: number;
  verdict: 'ACCEPT' | 'REJECT' | 'NEEDS_REVISION';
  chronosRecommendation: string;
  gateAnalyses: Array<{ label: string; standard: string; status: 'PASS' | 'ADVERSE'; judgment: string }>;
  adverseFindings: string[];
}

export interface FinancialModelArtifact {
  modelId: string;
  type: '3-STATEMENT' | 'SENSITIVITY' | 'ASSUMPTIONS';
  timestamp: number;
  assumptions: Array<{ id: string; category: string; label: string; value: number; unit: string; iasCompliance: string }>;
  scenarios: SensitivityScenario[];
  summary: {
    revenue: number;
    ebitda: number;
    netIncome: number;
    totalAssets: number;
    totalLiabilities: number;
    totalEquity: number;
    isBalanced: boolean;
  };
}

export interface SensitivityScenario {
  id: string;
  label: string;
  projectedRoi: number;
  cashRunwayMonths: number;
  riskScore: number;
}

export interface CashflowEntry {
  category: 'OPERATING' | 'INVESTING' | 'FINANCING';
  description: string;
  amount: number;
  standard: string;
}

export interface WorkingCapitalSnapshot {
  currentAssets: number;
  currentLiabilities: number;
  inventory: number;
  receivables: number;
  payables: number;
  currentRatio: number;
  acidTestRatio: number;
  cccDays: number;
}

export interface ActivityBasedCosting {
  activity: string;
  costPool: string;
  costDriver: string;
  quantity: number;
  unitCost: number;
  totalAllocatedCost: number;
}

export interface OpFinArtifact {
  timestamp: number;
  cashflowSummary: CashflowEntry[];
  workingCapital: WorkingCapitalSnapshot;
  abcAnalysis: ActivityBasedCosting[];
  breakEvenUnits: number;
  breakEvenRevenue: number;
}

export interface PSCEntry {
  id: string;
  name: string;
  natureOfControl: string;
  percentageControl: number;
  isIntergenerationalTrust: boolean;
  successionRank: number;
}

export interface RegulatoryCheck {
  act: string;
  status: 'COMPLIANT' | 'PENDING';
  lastAuditDate: string;
  notes: string;
}

export interface SovereignValuation {
  method: string;
  valueNgn: number;
  growthRate: number;
  wacc: number;
  terminalValue: number;
}

export interface GRCLegacyArtifact {
  timestamp: number;
  pscRegistry: PSCEntry[];
  complianceChecklist: RegulatoryCheck[];
  valuationLedger: SovereignValuation;
  successionMap: {
    nodes: string[];
    links: Array<{ source: string; target: string; value: number }>;
  };
}

export interface OKR {
  objective: string;
  status: 'ON_TRACK' | 'BEHIND';
  keyResults: Array<{ label: string; current: number; target: number; unit: string }>;
}

export interface PMArtifact {
  timestamp: number;
  bsc: {
    financial: string[];
    customer: string[];
    internalProcess: string[];
    learningGrowth: string[];
  };
  okrs: OKR[];
  rewardLogic: { equityVestedPct: number; successionReadinessScore: number };
}

export interface FlashReport {
  id: string;
  category: string;
  title: string;
  content: string;
  impactLevel: 'CRITICAL' | 'MODERATE' | 'INFO';
  status?: string;
}

export interface MISArtifact {
  timestamp: number;
  flashReports: FlashReport[];
  predictiveInsight: { action: string; reasoning: string; confidence: number };
  dataIntegrityFlow: Array<{ module: string; status: 'SYNCED' | 'DRIFT' }>;
}

export interface QuantArtifact {
  timestamp: number;
  forecasts: Array<{ variable: string; projection: Array<{ period: string; value: number }>; regressionSlope: number; rSquared: number; inflationImpactPct: number }>;
  tpLedger: Array<{ id: string; sourceNode: string; targetNode: string; amount: number; method: string; isArmsLength: boolean; oecdComplianceNote: string }>;
  statisticalSampling: { method: string; anomaliesDetected: number; confidenceInterval: string };
}

export interface UILArtifact {
  timestamp: number;
  sector: 'MSME' | 'MNO' | 'GOVERNMENT';
  compliancePulse: string;
  msmeCashToAccrual?: { cashBasisProfit: number; accrualAdjustments: number; taxLiability: number };
  mnoMetrics?: { actualRevenueAssurance: number; expectedRevenue: number; interconnectLeakage: number; spectrumAmortization: number; trafficVolume: number };
  ipsasMetrics?: { budgetPerformance: number; debtSustainabilityRatio: number; dpiFiscalImpact: number; publicAssetValuation: number };
}

export interface AScopeArtifact {
  timestamp: number;
  activeLayer: string;
  data: {
    terra: {
      globalGdpGrowth: number;
      commodityPrices: Array<{ label: string; value: number; trend: 'UP' | 'DOWN' }>;
      interestRateMatrix: Array<{ region: string; rate: number }>;
    };
    regio: {
      afcftaVolume: number;
      currencyBaskets: Array<{ label: string; strength: number }>;
      regionalStabilityIndex: number;
    };
    natio: {
      debtClockNgn: number;
      inflationHeatmap: Array<{ sector: string; value: number }>;
      fiscalPerformanceScore: number;
    };
    micro: {
      mnoTrafficIndex: number;
      msmeLiquidityTrend: number;
      industryBenchmarks: Array<{ industry: string; health: number }>;
    };
    ego: {
      realTimeNetWorth: number;
      riskExposureScore: number;
      pulseHistory: Array<{ time: string; value: number }>;
    };
  };
  chronosInsight: string;
}

export interface OtaBriefArtifact {
  timestamp: number;
  ledger: Array<{ year: string; revenue: number; opex: number; taxFirs: number; ebitda: number; netProfit: number; workingCapital: number; dscr: number; npv: number; roi: number }>;
  buildings: Array<{ id: string; name: string; npv: number; height: number; x: number; y: number }>;
  chronosAnalysis: string;
}

export interface JusticeParticipant {
  id: string;
  name: string;
  region: string;
  tier: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export type SystemLanguage = 'EN' | 'YO' | 'HA' | 'IG';

export interface FortressHubStatus {
  id: string;
  country: Jurisdiction;
  status: 'OPTIMAL' | 'FAILOVER_ACTIVE' | 'MAINTENANCE' | 'PROVISIONING';
  load: number;
  uptime: string;
  failoverTargetId?: string;
  residencyLock: boolean;
}

export interface ASVNodeHealth {
  id: string;
  location: string;
  status: 'OPTIMAL' | 'FAILOVER' | 'OFFLINE';
  uptime: string;
  load: number;
  latency: number;
  powerSource: string;
  pqcMode: string;
  ambientTemp: number;
  coolingMode: string;
  pue: number;
  leasingModel: string;
  hardwareModel: string;
  storageConfig: string;
  redundancy: string;
  connectivity: string;
  opExEfficiency: number;
}

export interface StabilityTelemetry {
  digitalLedgerBalance: number;
  physicalAssetVerification: number;
  discrepancyDelta: number;
  status: string;
  lastPqcValidation: string;
  vfmIndex: number;
  investorYield: number;
  revenuePerNode: number;
  hedgedCapital: number;
  nationalEconomicGain: number;
  forensicHeartbeat: string;
  networkEfficiency: number;
  realTimeRoi: number;
  capitalUtilized: number;
  stablecoinRatio: number;
  infrastructureSavings: number;
  liquidityCoreTotal: number;
  lastOnlineTimestamp: number;
  hardwareAssetValueNgn: number;
  annualDepreciationRate: number;
  warrantyDays_Remaining: number;
  runwayDays_Remaining: number;
  dlaOutstandingNgn: number;
  isExternalDebtFree: boolean;
  turnoverNgn: number;
  turnover_Ngn: number;
  governanceMode: string;
  secretaryStatus: string;
}

export type AnomalySeverity = 'STRIKE' | 'WARNING' | 'NOMINAL';
export type OracleMode = 'STRATEGIC' | 'FORENSIC' | 'PREDICTIVE' | 'UNIVERSAL' | 'DIGITAL_TWIN' | 'PREDICTIVE_GOVERNANCE' | 'ECONOMY' | 'WEB3' | 'FUTURE' | 'CHRONOS' | 'REGULATORY';

export interface OracleInsight {
  id: string;
  timestamp: number;
  mode: OracleMode;
  confidenceScore: number;
  sovereignCitation?: string;
  headline: string;
  impactLevel: 'CRITICAL' | 'MODERATE' | 'LOW';
  vector: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  payload: string;
}

export interface MacroIndicator {
  label: string;
  value: number;
  trend: 'UP' | 'DOWN' | 'FLAT';
  correlation: string;
}

export interface Shareholder {
  id: string;
  name: string;
  class: string;
  shares: number;
  ownershipPct: number;
  vested: boolean;
}

export interface BoardResolution {
  id: string;
  title: string;
  date: string;
  status: 'PASSED' | 'FAILED' | 'PENDING';
  votesFor: number;
  votesAgainst: number;
  hash: string;
}

export interface WalletAsset {
  id: string;
  rail: string;
  symbol: string;
  balance: number;
  valueUsd: number;
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  change24h: number;
  yieldApy: number;
  velocity: number;
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: string;
  status: string;
}

export type LedgerStatus = 'PENDING' | 'CLEARED' | 'FLAGGED';
export type PaymentRail = 'FIAT_BANK' | 'BRICS_PAY' | 'USDT_TRC20' | 'USDC' | 'SOLANA' | 'BINANCE_SC' | 'BASE' | 'ETHEREUM' | 'PI_NETWORK' | 'CBDC' | 'E_NAIRA';

export interface BudgetForecast {
  period: string;
  projected: number;
  actual: number;
}

export interface FiscalGateResult {
  gate: string;
  status: 'PASS' | 'ADVERSE' | 'PENDING';
  notes: string;
}

export interface ContractProposal {
  id: string;
  partnerName: string;
  projectTitle: string;
  valueUsd: number;
  terms: string;
  ledgerType: string;
  jurisdiction: string;
  status: string;
}

export interface CreditOffer {
  id: string;
  provider: string;
  amountLimit: number;
  interestRate: number;
  termMonths: number;
  status: 'AVAILABLE' | 'LOCKED';
  requirements: string[];
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  type: 'FULL_TIME' | 'CONTRACTOR' | 'FREELANCER';
  jurisdiction: string;
  grossSalary: number;
  currency: string;
  rail: PaymentRail;
  taxStatus: 'COMPLIANT' | 'REVIEW_NEEDED';
  lastPaid: string;
  department: string;
  email: string;
  bankDetails: string;
  taxId?: string;
  pensionId?: string;
  allowances: Array<{ type: string; amount: number }>;
  deductions: Array<{ type: string; amount: number }>;
}

export type SentinelSector = 'SYSTEM_INTEGRITY' | 'MACRO_ECONOMICS' | 'BLOCKCHAIN_SECURITY' | 'LEGAL_COMPLIANCE' | 'DEFI' | 'FOREX' | 'INFRA';

export interface SentinelPulse {
  id: string;
  sector: SentinelSector;
  timestamp: number;
  message: string;
  threatLevel: 'NEUTRAL' | 'ELEVATED' | 'CRITICAL' | 'EXISTENTIAL';
  agentAction: 'MONITORING' | 'INTERCEPTING' | 'UPGRADING';
  details: string;
}

export interface SystemEvolution {
  id: string;
  version: string;
  type: 'SECURITY' | 'INFRASTRUCTURE' | 'LOGIC';
  proposal: string;
  impact: string;
  consensus: number;
  status: 'DEPLOYING' | 'VOTING' | 'PROPOSED';
  timeRemaining: string;
}

export interface PulseItem {
  id: string;
  type: 'ALPHA' | 'SYSTEM' | 'MARKET' | 'SOCIAL';
  timestamp: number;
  title: string;
  content: string;
  impact: 'HIGH' | 'MED' | 'LOW';
  author: string;
}

export interface CarbonCreditListing {
  id: string;
  project: string;
  location: string;
  type: 'FORESTRY' | 'RENEWABLE' | 'BLUE_CARBON' | 'DIRECT_CAPTURE';
  pricePerTon: number;
  availableTons: number;
  certification: string;
  vintage: string;
}

export interface ESGMetrics {
  carbonFootprintTonnes: number;
  netZeroProgress: number;
  offsetsRetired: number;
  sustainabilityScore: number;
  lastAuditDate: string;
}

export interface GrantOpportunity {
  id: string;
  title: string;
  provider: string;
  amount: number;
  matchScore: number;
  deadline: string;
  focusArea: string;
  status: 'OPEN' | 'CLOSED';
  grantorPersona: 'GOOGLE' | 'GATES' | 'WORLD_BANK';
  abstract: string;
}

export interface SovereignProfile {
  legalName: string;
  registrationNumber: string;
  jurisdiction: Jurisdiction;
  lei: string;
  trustScore: number;
  documents: Array<{ type: string; idNumber: string; status: 'PENDING' | 'VERIFIED'; verificationDate: string; hash: string }>;
}

export interface AjoGroup {
  id: string;
  name: string;
  contributionAmount: number;
  cycle: 'WEEKLY' | 'MONTHLY';
  members: number;
  payoutDate: string;
  myTurnDate: string;
}

export interface ImpactAction {
  userId: string;
  actionType: 'SKILL_VERIFICATION' | 'ASSET_SECURITY';
  timestamp: number;
  impactValue: number; // Contribution to 6M jobs goal
}

export interface ImpactReport {
  month: string;
  totalActions: number;
  totalImpact: number;
  progressToGoal: number; // Percentage of 6M jobs
}

export interface BankTransactionShard {
  id: string;
  timestamp: number;
  description: string;
  amount: number;
  beneficiary: string;
  beneficiaryAccount?: string;
  source: 'API_STREAM' | 'SOVEREIGN_CARD';
  riskScore: number;
  isBlacklisted: boolean;
  isAnomaly?: boolean;
  violationType?: string;
  vendorTaxId?: string;
}

export interface ASI_Alert_Shard {
  alertId: string;
  timestamp: number;
  threatLevel: ASI_Threat_Level;
  institution: string;
  transactionId: string;
  channels: string[];
  status: 'DISPATCHED' | 'PENDING';
  mauSignId: string;
}

export interface VaultToken {
  id: string;
  bankName: string;
  encryptedToken: string;
  status: 'ACTIVE' | 'INACTIVE';
  expiry: number;
}

export interface BridgeReconciliationResult {
  matchedTransactions: number;
  unmatchedLedgerEntries: number;
  totalDiscrepancy: number;
  discrepancyNodes: Array<{ ledgerId: string; bankId?: string; vendorTaxId: string; ledgerAmount: number; bankAmount: number; delta: number; reason: string; severity: 'STRIKE' | 'WARNING' }>;
  status: 'PARITY_OK' | 'DISCREPANCY_DETECTED' | 'CRITICAL_LEAK';
}

export interface SpendAuthorizationRequest {
  cardId: string;
  merchantId: string;
  merchantName: string;
  amount: number;
  currency: string;
  departmentId: string;
  mauSignHash: string;
}

export interface SpendTelemetryPulse {
  nodeId: string;
  amount: number;
  merchantId: string;
  category: string;
  logicHash: string;
  timestamp: number;
}

export interface VirtualCard {
  id: string;
  holderName: string;
  pan: string;
  expiry: string;
  cvv: string;
  type: 'VIRTUAL';
  network: 'VISA' | 'MASTERCARD';
  status: 'ACTIVE' | 'FROZEN';
  balance: number;
  currency: string;
  spendingLimit: number;
  spendToday: number;
  billingAddress: string;
  maintenanceFeeDate: string;
}

export interface ASVEntry {
  did: string;
  encrypted_payload: {
    cipher_text: string;
    pqc_wrapped_key: string;
    algorithm_stack: string[];
  };
  metadata: {
    issuer: string;
    regulatory_compliance: string;
  };
  ledger_block?: LedgerBlock;
}

export interface LedgerBlock {
  event_id: string;
  did_ref: string;
  logic_rationale: string;
  hash_merkle_root: string;
  timestamp_utc: string;
}

export interface AttestationResult {
  status: 'VERIFIED' | 'COMPROMISED';
  quote: string;
  timestamp: number;
}

export interface AnchorResult {
  entry: ASVEntry;
  ledger_block: LedgerBlock;
}

export interface CardTransactionRequest {
  merchantName: string;
  amount: number;
  mauSignHash?: string;
}

export interface CardAuthResult {
  success: boolean;
  status: 'APPROVED' | 'DENIED_AUTH' | 'DENIED_BUDGET' | 'DENIED_RISK';
  logicHash: string;
  partnerRef?: string;
}


export interface ComplianceMandate {
  id: string;
  jurisdiction: Jurisdiction;
  title: string;
  description: string;
  effectiveDate: string;
  status: 'active' | 'pending' | 'draft';
  logic: string; // Human-readable logic for the agent
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  jurisdiction: Jurisdiction;
  currency: string;
  baseSalary: number;
  deductions: {
    tax: number;
    statutory: number;
    other: number;
  };
  netPay: number;
  streamingEnabled: boolean;
  lastDisbursement: string;
}

export interface SovereignAudit {
  id: string;
  timestamp: string;
  amount: number;
  currency: string;
  status: 'flagged' | 'cleared' | 'recovered';
  reasoningHash: string;
  requiresHitl: boolean;
  hitlApprovedBy?: string;
}

export interface TaxTag {
  id: string;
  tag: '#EIS-2026-AI' | '#R&D-2026' | '#SME-GRANT';
  amount: number;
  description: string;
  timestamp: string;
}

export interface RevenueMetrics {
  totalRevenue?: number;
  growth?: number;
  activeUsers?: number;
  complianceScore?: number;
  regionalData?: Array<{ region: string; revenue: number; growth: number }>;
  totalAuditors?: number;
  totalCommissionNgn?: number;
  heatmapData?: Array<{ lat: number; lng: number; reportCount: number }>;
}

export interface SII_Enrollment {
  userId: string;
  courseId?: string;
  status?: 'enrolled' | 'completed' | 'certified';
  progress?: number;
  startDate?: string;
  completionDate?: string;
  rcNumber?: string;
  professionalId?: string;
  paymentStatus?: 'PENDING' | 'COMPLETED';
  enrolledAt?: number;
}

export interface TransparencyIndex {
  budgetAuditabilityScore: number;
  dataStandardizationLevel: string;
  auditTrailIntegrity: number;
  lastAuditTimestamp: number;
}

export interface RegulatoryRisk {
  riskScore: number;
  landscapeAnalysis: string;
  mitigationStrategy: string;
}

export interface EconomicValueAdded {
  evaScore: number;
  projectedROI: number;
  sovereignImpact: string;
}

export type ASI_Threat_Level = 'LOW' | 'ELEVATED' | 'CRITICAL' | 'SOVEREIGN_BREACH';

export interface ASI_Handshake_Payload {
  data: any;
  threatLevel: ASI_Threat_Level;
  origin: string;
  signature?: string;
}

export interface ASI_Handshake_Response {
  status: 'ACCEPTED' | 'REJECTED' | 'QUARANTINED' | 'RATIFIED';
  receiptHash: string;
  timestamp: number;
  message?: string;
}

export interface CSACertificate {
  id: string;
  userId: string;
  issueDate: string;
  expiryDate: string;
  hash: string;
  auditorId?: string;
  auditorName?: string;
  pqcSignature?: string; // FIPS 204
  ledgerHash?: string;
}

export interface DaoMember {
  id: string;
  name: string;
  role: string;
  rank: string;
  justicePoints: number;
  nodesReferred: number;
  proposalsVoted: number;
  lifetimeSavings?: number;
}

export interface DaoProposal {
  id: string;
  title: string;
  status: string;
  category: string;
  votesFor: number;
  votesAgainst?: number;
  endTime?: string;
}

export interface DlaEntry {
  id: string;
  description: string;
  timestamp: number;
  status: string;
  amountNgn: number;
}

export interface ImpactMetric {
  id: string;
  name: string;
  value: number;
  label: string;
  color: string;
  baseline: number;
  delta: number;
}

export interface HouseholdBudget {
  category: string;
  allocated: number;
  spent: number;
  autoRefill: boolean;
}

export interface PensionAsset {
  id: string;
  name: string;
  value: number;
  provider: string;
  balance: number;
  rsaPin: string;
  lastContribution?: string;
  status?: string;
}

export interface RegionalReadiness {
  region: string;
  score: number;
}

export interface HardwareSpec {
  id: string;
  name: string;
  model: string;
  grade: string;
  cpu: string;
  power: string;
  storage: string;
  ram: string;
  network?: string;
  warrantyStatus?: string;
  isSimulated?: boolean;
  specialization?: string;
}

export interface ProcurementItem {
  id: string;
  name?: string;
  description: string;
  unitPriceNgn: number;
  quantity?: number;
  status?: string;
  accountingType?: string;
}

export interface InfrastructureVendor {
  id: string;
  name: string;
  region: string;
  contact: string;
  email?: string;
  sla?: string;
  specialization?: string;
  warrantyProtocol?: string;
}

export interface PriceBenchmark {
  id: string;
  price: number;
  item: string;
  localPriceNgn: number;
  globalPriceUsd?: number;
  shippingEstimateUsd?: number;
  dutyEstimateNgn?: number;
  totalDeltaPct?: number;
}

export interface IntegratedApp {
  id: string;
  name: string;
  category: string;
  icon: any;
  status: string;
  description: string;
  permissionLevel: string;
}

export interface RwaAsset {
  id: string;
  name: string;
  ticker: string;
  tokenBalance: number;
  tokenPrice: number;
  type: string;
  oracleStatus: string;
  issuer: string;
  contractAddress: string;
  realWorldValuation: number;
  yieldApy: number;
  taxEvent: string;
  jurisdiction: string;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  vetting?: VettingResult;
  requestedSalary: number;
  equityOfferPct: number;
  status: string;
  backgroundVerified: boolean;
}

export interface VestingSchedule {
  id: string;
  details: string;
  totalDurationMonths: number;
  cliffMonths: number;
  equityTotalPct: number;
}

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'NOMINAL' | 'HIGH_RISK_CHEATER' | 'LOGIC_MISMATCH';

export type VettingTier = 'TIER_1' | 'TIER_2' | 'TIER_3' | 'REJECTED' | 'ELITE_ARCHITECT' | 'TECHNICAL_LEAD';

export interface VettingResult {
  result: string;
  architectureScore: number;
  tier: VettingTier;
  acidComplianceScore: number;
  sentimentProfile: any;
  alignmentScore: number;
  forensicSummary: string;
  riskLevel: RiskLevel;
  totalScore?: number;
  securityScore?: number;
  hardwareScore?: number;
  timestamp?: number;
}

export type ReportType = 'FISCAL_LEAKAGE' | 'RECOVERY_ROI' | 'SOVEREIGN_IMPACT' | 'AML_PULSE' | 'GRANT_ALIGNMENT' | 'INVESTOR_SUMMARY' | 'FORENSIC' | 'SOLVENCY';


export interface Scenario {
  id: string;
  name: string;
}

export interface ExposureMetric {
  id: string;
  value: number;
  category: string;
  score: number;
  trend: string;
  details: string;
}

export interface CardTransaction {
  id: string;
  amount: number;
}

export interface ASI_Consent_Ledger {
  userId: string;
  seal: string;
  timestamp: number;
  consents: any;
  threatLevel: ASI_Threat_Level;
}

export interface SettlementRule {
  id: string;
  rule: string;
  name: string;
  percentage: number;
  destination: string;
  autoConvert: boolean;
}

export interface VirtualAccount {
  id: string;
  balance: number;
  accountName: string;
  status: string;
  bankName: string;
  accountNumber: string;
  totalInflow: number;
  currency: string;
  assignedProject?: string;
}

export interface SwitchTransaction {
  id: string;
  amount: number;
  timestamp: number;
  currency: string;
  sender: string;
  splits: any[];
  status: string;
  fee: number;
}

export interface BankAccount {
  id: string;
  balance: number;
  bankName: string;
  ndpcHash: string;
  lastSync: string;
  accountNumber: string;
  accountName: string;
  currency: string;
  status: string;
}

export interface TradFiAuditItem {
  id: string;
  details: string;
  bankRef: string;
  date: string;
  violationType: string;
  amount: number;
  regulatoryCitation: string;
  description: string;
}

export type ForensicPolicy = 'NRS_2026' | 'CBN_2020' | 'FINANCE_ACT_2023';

export interface ForensicPolicyObj {
  id: string;
  policy: string;
}

export interface Shipment {
  id: string;
  status: string;
  origin: string;
  cargo: string;
  destination: string;
  valueUsd: number;
  carrier: string;
  eta?: string;
  documents?: any;
}

export interface TradeFinanceInstrument {
  id: string;
  type: string;
  counterparty: string;
  status: string;
  currency: string;
  amount: number;
  smartContractAddress: string;
  maturityDate: string;
}
