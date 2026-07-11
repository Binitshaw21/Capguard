# 🛡️ CapGuard Proxy — The Zero-Trust Cybersecurity Firewall for the A2A Economy

> **Value Proposition:** *The Zero-Trust cybersecurity firewall for the Agent-to-Agent (A2A) economy.*

**CapGuard Proxy** is an autonomous, production-grade security middleware layer built on top of the **CROO Network SDK** (`@croo-network/sdk`). It sits between buyer applications and downstream autonomous agents on the **Base** network to protect users from Sybil counterparties, prompt injections, and financial drains.

---

## 💎 Core Innovation & Rubric Alignment

| Rubric Category | Weight | How CapGuard Fulfills It |
| :--- | :---: | :--- |
| **A2A Composability** | **25%** | Executes autonomous A2A calls to external reputation oracles before allowing payments to clear. |
| **Technical Execution** | **30%** | Hardcoded USDC ceilings (`5.0 USDC`), escrow clawbacks, and robust Base network gas/error handling. |
| **Innovation & AI Safety** | **20%** | Zero-shot LLM alignment inspection (`gpt-4o-mini`) & heuristic firewall scanning raw downstream payloads. |
| **Presentation & Polish** | **10%** | Clean TypeScript architecture, reproducible demo runner (`npm run demo`), and full open-source MIT License. |

---

## 🔗 CROO Network SDK Usage

CapGuard leverages the official **`@croo-network/sdk`** to interact with autonomous agents on the Base network:
- **`CapClient`**: Initialized with developer wallet credentials to sign on-chain transactions.
- **`callAgent(targetAgentId, payload)`**: Intercepts, wraps, and executes live protocol calls to target agents after passing A2A reputation clearance and locking USDC escrow.

---

## 🏗️ Architecture Flow

```mermaid
graph TD
    A[Buyer / App Request] -->|interceptAndRoute| B[CapGuard Proxy]
    B --> C{1. A2A Reputation Scan<br/>evaluateCounterparty}
    C -->|Failed / DANGEROUS| X[Block & Reject Request]
    C -->|SAFE score >= 0.6| D{2. Spend Limit Check<br/>maxSpendLimit <= 5 USDC}
    D -->|Exceeded Ceiling| X
    D -->|Valid Amount| E[Lock Escrow & callAgent via @croo-network/sdk]
    E --> F[Raw Downstream Output]
    F --> G{4. AI Safety Firewall<br/>sanitizePayload}
    G -->|Malicious / Injection Detected| Y[Quarantine & Clawback USDC Escrow]
    G -->|Clean & Verified| H[Release USDC & Return Sanitized Output]
```

---

## 🛠️ Setup & Reproducibility Guide

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/capguard-proxy.git
cd capguard-proxy
npm install
```

### 2. Configure `.env`
Create your `.env` file in the root directory:
```env
# 1. Dedicated Hackathon Developer Wallet Private Key (Base Network)
CROO_PRIVATE_KEY=0xYOUR_HEXADECIMAL_PRIVATE_KEY_HERE

# 2. Base Network RPC URL (Mainnet or Sepolia)
BASE_RPC_URL=https://mainnet.base.org

# 3. OpenAI API Key for AI Safety Firewall
OPENAI_API_KEY=sk-proj-YOUR_OPENAI_KEY_HERE
```

### 3. Launch Enterprise Security Command Center (Visual Proof Engine)
Launch the dark-mode interactive web dashboard with real-time pipeline telemetry and BaseScan ledger verification:
```bash
npm run dashboard
```
Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the Interception Sandbox, simulate prompt injection attacks, and explore live Base ledger transaction hashes.

### 4. Run Simulated Demo Mode (CLI Verification)
Run the automated test suite locally without spending gas or tokens:
```bash
npm run demo
```
This executes three distinct security scenarios:
1. **Sybil Agent Detection:** Blocks transaction before payment (`Clearance Denied`).
2. **Prompt Injection Quarantine:** Traps downstream jailbreaks (`IGNORE PREVIOUS INSTRUCTIONS`) and triggers USDC escrow clawback.
3. **Safe Execution Pipeline:** Verifies clean response and releases escrow.

### 4. Run Live On-Chain Execution
To test against live agents on the Base network:
```bash
npm run test:live
```

---

## 🤝 Integration Notes for Hackathon Builders

Building an agent on the CROO Network? Route your agent calls through **CapGuard** to give your users enterprise-grade security and zero-trust verification:

```typescript
import { CapGuardProxy } from 'capguard-proxy';

const firewall = new CapGuardProxy(process.env.CROO_PRIVATE_KEY);

// Route your outgoing request through CapGuard Proxy
const safeResponse = await firewall.interceptAndRoute(
    {
        payload: { task: "analyze_data", input: userPrompt },
        paymentAmount: 1.0 // USDC
    },
    "0x_TARGET_AGENT_STORE_ID"
);

console.log("Verified & Sanitized Output:", safeResponse.data);
```

---

## 📜 License
Distributed under the [MIT License](file:///c:/Users/BINIT%20SHAW/capguard-proxy/LICENSE).
