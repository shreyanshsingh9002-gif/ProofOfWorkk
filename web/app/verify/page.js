"use client";

import { useState } from "react";
import SiteFrame from "../../components/SiteFrame";
import { getEthereumContext } from "../../lib/contract";
import { sha256Hex } from "../../lib/hash";
import { formatTimestamp } from "../../lib/format";

function normalizeHashInput(value) {
  const raw = value.trim();
  if (!raw) throw new Error("Please enter a hash.");
  const noPrefix = raw.startsWith("0x") ? raw.slice(2) : raw;
  if (!/^[a-fA-F0-9]{64}$/.test(noPrefix)) {
    throw new Error("Hash must be 64 hexadecimal characters.");
  }
  return `0x${noPrefix.toLowerCase()}`;
}

export default function VerifyPage() {
  const [hashInput, setHashInput] = useState("");
  const [verifyFile, setVerifyFile] = useState(null);
  const [status, setStatus] = useState("Ready to verify hash.");
  const [result, setResult] = useState(null);

  async function generateHashFromFile() {
    if (!verifyFile) return;
    try {
      setStatus("Generating SHA-256 from uploaded file…");
      const computed = await sha256Hex(verifyFile);
      setHashInput(computed);
      setStatus("Hash generated. Click Verify Hash to continue.");
    } catch (error) {
      setStatus(error.message || "Failed to generate hash.");
    }
  }

  async function verifyHash() {
    try {
      const normalized = normalizeHashInput(hashInput);
      setStatus("Querying Sepolia…");
      const { contract } = await getEthereumContext({ readOnly: true });
      const [exists, owner, timestamp] = await contract.verifyFile(normalized);
      setResult({ exists, owner, timestamp, hash: normalized });
      setStatus(exists ? "✓ Hash verified on-chain." : "Hash not found on-chain.");
    } catch (error) {
      setStatus(error.shortMessage || error.message || "Verification failed.");
    }
  }

  return (
    <SiteFrame active="verify">
      <main className="tool-grid">
        {/* Left: inputs */}
        <section className="glass form-card">
          <div className="section-head">
            <h1>Verify Any Hash</h1>
            <p>Paste a SHA-256 hash or upload a file to generate one, then check on-chain proof.</p>
          </div>

          <div className="stack">
            <label className="field-label">Paste hash manually</label>
            <input
              type="text"
              className="hash-input"
              placeholder="0x or 64 hex chars…"
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
            />
            <button onClick={verifyHash} className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Verify Hash
            </button>

            <div className="divider" />

            <label className="field-label">Or generate from file</label>
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setVerifyFile(file);
              }}
            />
            <button
              onClick={generateHashFromFile}
              disabled={!verifyFile}
              className="btn-secondary"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Generate Hash From File
            </button>
          </div>
        </section>

        {/* Right: result */}
        <section className="glass soft-card">
          <p className="panel-title">Verification Result</p>

          {result ? (
            <div className="detail-box">
              <span className={`result-badge ${result.exists ? "verified" : "not-found"}`}>
                {result.exists ? "✓ Verified On-chain" : "✕ Not Registered"}
              </span>
              <div className="detail-row" style={{ marginTop: "0.8rem" }}>
                <span className="detail-key">Hash</span>
                <span className="detail-val">{result.hash}</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Owner</span>
                <span className="detail-val">{result.exists ? result.owner : "—"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Time</span>
                <span className="detail-val">{result.exists ? formatTimestamp(result.timestamp) : "—"}</span>
              </div>
            </div>
          ) : (
            <p className="meta-line" style={{ marginBottom: "1rem" }}>
              No verification result yet. Enter a hash and click verify.
            </p>
          )}

          <div className="subhead">Activity</div>
          <div className="activity-log">{status}</div>
        </section>
      </main>
    </SiteFrame>
  );
}
