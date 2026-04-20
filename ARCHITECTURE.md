# SNI Chronos Open-Core (v1.0) Architecture

## 1. Technical Breakdown: Chronos Extraction Engine
The `ChronosExtractionEngine` (`/src/use-cases/ChronosExtractionEngine.ts`) is the flagship logic parser that converts raw ledger data into actionable regulatory findings.

### A. Statement Parsing & Sanitization
*   **Method**: Extracts multi-column CSVs, cleansing delimiter variances, stripping generic headers, and converting arbitrary string data (like "-1000.00") into stable numerical variants.

### B. Revenue Assurance Evaluation Loop
Once parsed into `ParsedTransaction` objects, the `analyzeTransactions` loop applies the Open-Core rules over every line-item sequentially using O(N) complexity constraints:

1.  **Local MSME Pipeline (NG):**
    *   Targets keywords: `sms`, `maintenance`, `card fee`.
    *   Condition check: Validates if `amount > 0` (fee charged).
    *   Action: Flags as `HIDDEN_FEE` via `createFinding` with 0.99 logic confidence. Note: By NG MSME Guidelines 2026, these *must* be ₦0.
2.  **Transfer Cap Logic:**
    *   Targets keywords: `transfer fee`, or small native interbank transfers.
    *   Condition check: Identifies if the parent transaction is < ₦5,000 but the mapped fee is > ₦10.
    *   Action: Subtracts the ₦10 cap from the charge to formulate the `leakageAmount`. 
3.  **Institutional Market Variance:**
    *   Forex Pipeline: Flags institutional `fx spread` over 0.5% against nominal bounds.
    *   Credit/Loan Pipeline: Identifies `loan interest` variances that exceed standard 0.01% shifts based on the Institutional Loan Framework 2026.

### C. ZKP Hashing & Traceability
Generates a cryptographic `regulatoryHash` combining: `[UUID] | [Jurisdiction] | [Law Reference] | [Reasoning]` alongside a synthetic `zkpHeader`. This isolates Personally Identifiable Information (PII) from the metadata, ensuring NDPA 2023 compliance.

## 2. Technical Breakdown: Chronos Analysis Engine
The `ChronosAnalysisEngine` (`/src/use-cases/ChronosAnalysisEngine.ts`) manages Natural Language Processing (NLP) against external policy.

### A. Generative Policy Scanning
*   **Infrastructure**: Connects to the `@google/genai` (Gemini / Vertex AI) bridge.
*   **Behavior**: Takes unbounded text strings (such as a 12-page CBN Circular) and passes them into a refined prompt emphasizing Nigerian DPI, NTA 2026 compliance, and systemic fiscal stability.

### B. Output Serialization
*   Transforms raw LLM reasoning into the deterministic `AnalysisResult` JSON containing:
    *   `summary`: A human-readable executive trace.
    *   `impactLevel`: Strict severity enum (`Critical`, `High`, `Medium`, `Low`).
    *   `affectedModule`: Used by the `SNIDispatcher` agent to route the update.
    *   `recommendedActions`: Instructions for the Governor (e.g., "Update SNI reporting templates").

## 3. The Open-Source Boundary Contract
By design, the **SNI Chronos Open-Core (v1.0)** codebase implements a strict `Boundary Notice`.
*   **Code Enforcement:** Extraction Engine code and core UI components (like `ChronosForensicAuditor`) proactively redirect advanced features—such as *Official Forensic Demand Letters* and *Sovereign Vault Storage*—outwards.
*   **The Guardrail:** A visual and programmatic block dictates that while any organization can use this Open-Core version to find leakages and generate preliminary Proofs, high-stakes finality must occur through SIL Ltd’s fully vetted Managed Portal.
