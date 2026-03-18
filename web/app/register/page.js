"use client";

import { useMemo, useState } from "react";
import SiteFrame from "../../components/SiteFrame";
import { getEthereumContext } from "../../lib/contract";
import { classifyFile, sha256Hex } from "../../lib/hash";
import { formatTimestamp, shortAddress } from "../../lib/format";

export default function RegisterPage() {
  const [wallet, setWallet] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [hash, setHash] = useState("");
  const [classification, setClassification] = useState("");
  const [status, setStatus] = useState("Ready to register file hash.");
  const [result, setResult] = useState(null);

  const canProcess = useMemo(() => !!selectedFile, [selectedFile]);

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        setStatus("MetaMask not detected.");
        return;
      }
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const { signer } = await getEthereumContext({ readOnly: false });
      const address = await signer.getAddress();
      setWallet(address);
      setStatus("Wallet connected on Sepolia.");
    } catch (error) {
      setStatus(error.shortMessage || error.message || "Could not connect wallet.");
    }
  }

  async function generateHash() {
    if (!selectedFile) return;
    try {
      setStatus("Generating SHA-256 hash…");
      const computed = await sha256Hex(selectedFile);
      setHash(computed);
      setClassification(classifyFile(selectedFile));
      setResult(null);
      setStatus("Hash generated. You can now store or verify it.");
    } catch (error) {
      setStatus(error.message || "Failed to generate hash.");
    }
  }

  async function registerHash() {
    if (!hash) { setStatus("Generate hash first."); return; }
    try {
      setStatus("Sending transaction to Sepolia…");
      const { contract } = await getEthereumContext({ readOnly: false });
      const tx = await contract.storeFile(hash);
      await tx.wait();
      setStatus(`Hash registered on-chain. Tx: ${tx.hash}`);
    } catch (error) {
      setStatus(error.shortMessage || error.message || "Transaction failed.");
    }
  }

  async function verifyCurrentHash() {
    if (!hash) { setStatus("Generate hash first."); return; }
    try {
      setStatus("Querying on-chain state…");
      const { contract } = await getEthereumContext({ readOnly: true });
      const [exists, owner, timestamp] = await contract.verifyFile(hash);
      setResult({ exists, owner, timestamp, hash });
      setStatus(exists ? "✓ Hash is verified on-chain." : "Hash not found on-chain.");
    } catch (error) {
      setStatus(error.shortMessage || error.message || "Verification failed.");
    }
  }

  return (
    <SiteFrame active="register">
      <main className="tool-grid">
        {/* Left: form */}
        <section className="glass form-card">
          <div className="section-head">
            <h1>Register File</h1>
            <p>Store your file hash as immutable proof on Ethereum Sepolia.</p>
          </div>

          <div className="stack">
            {/* Wallet */}
            <button onClick={connectWallet} className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              Connect Wallet
            </button>

            <div className={`wallet-bar ${wallet ? "connected" : ""}`}>
              <span className="wallet-status-dot" />
              {wallet ? shortAddress(wallet) : "Not connected"}
            </div>

            {/* File input */}
            <label className="field-label">Select file</label>
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setSelectedFile(file);
                setHash("");
                setClassification("");
                setResult(null);
              }}
            />

            <button onClick={generateHash} disabled={!canProcess} className="btn-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Generate SHA-256
            </button>

            {/* Detail box */}
            <div className="detail-box">
              <div className="detail-row">
                <span className="detail-key">File</span>
                <span className="detail-val">{selectedFile ? selectedFile.name : "—"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Type</span>
                <span className="detail-val">{classification || "—"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Hash</span>
                <span className="detail-val">{hash || "—"}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right: actions & result */}
        <section className="glass soft-card">
          <p className="panel-title">On-chain Actions</p>
          <div className="stack">
            <button onClick={registerHash} disabled={!hash} className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Store Hash On-chain
            </button>
            <button onClick={verifyCurrentHash} disabled={!hash} className="btn-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Verify This Hash
            </button>
          </div>

          <div className="subhead">Result</div>
          {result ? (
            <div className="detail-box">
              <span className={`result-badge ${result.exists ? "verified" : "not-found"}`}>
                {result.exists ? "✓ Verified" : "✕ Not Registered"}
              </span>
              <div className="detail-row" style={{ marginTop: "0.6rem" }}>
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
            <p className="meta-line">Run verification to see details.</p>
          )}

          <div className="subhead">Activity</div>
          <div className="activity-log">{status}</div>
        </section>
      </main>
    </SiteFrame>
  );
}
