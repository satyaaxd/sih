import React, { useState } from "react";
import { Modal } from "../UI/Modal";
import { Cpu, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from "lucide-react";
import { useBlockchain } from "../../context/BlockchainContext";

export const MintNFTModal = ({ isOpen, onClose }) => {
  const { mintNFT, employees } = useBlockchain();

  const [isMinting, setIsMinting] = useState(false);
  const [mintResult, setMintResult] = useState(null);
  const [formData, setFormData] = useState({
    id: `BEL-HDW-${Math.floor(100 + Math.random() * 900)}`,
    name: "BEL Encrypted Rugged Field Terminal",
    type: "Hardware",
    category: "Computing",
    department: "Engineering",
    assignedTo: "",
    specs: "MIL-STD-810H, Intel Core i7-13800HE, 32GB RAM, Dedicated TPM 2.0 Crypto Shield",
    tokenStandard: "ERC-721",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&auto=format&fit=crop&q=80"
  });

  const handleMint = async (e) => {
    e.preventDefault();
    setIsMinting(true);
    try {
      const selectedEmp = employees.find((emp) => emp.id === formData.assignedTo);
      const result = await mintNFT({
        ...formData,
        assignedEmployeeName: selectedEmp ? selectedEmp.name : "Unassigned"
      });
      setMintResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsMinting(false);
    }
  };

  const handleClose = () => {
    setMintResult(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={mintResult ? "Asset NFT Minted Successfully" : "Mint Enterprise Digital Asset / NFT"}
      subtitle={mintResult ? "On-chain token issued to BEL Smart Contract" : "Create immutable verifiable token representing physical or digital asset"}
      maxWidth="max-w-xl"
    >
      {!mintResult ? (
        <form onSubmit={handleMint} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-700 mb-1">Asset ID / Serial No.</label>
              <input
                type="text"
                required
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">Asset Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">Asset Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="Hardware">Hardware Device</option>
                <option value="Digital Credential">Digital Credential / Smart Card</option>
                <option value="Infrastructure">Server / Infrastructure</option>
                <option value="Security Token">HSM Token / Security Key</option>
                <option value="Laboratory Hardware">Laboratory Equipment</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="Engineering">Engineering</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Operations">Operations</option>
                <option value="Audit & Compliance">Audit & Compliance</option>
                <option value="IT & Security">IT & Security</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block font-medium text-slate-700 mb-1">Initial Assignee (Optional)</label>
              <select
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Leave Unassigned (Pool)</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.id} - {emp.name} ({emp.department})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className="block font-medium text-slate-700 mb-1">Technical Specs & Cryptographic Metadata</label>
              <textarea
                rows={3}
                value={formData.specs}
                onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="p-3 bg-purple-50/80 border border-purple-100 rounded-lg text-xs text-purple-900 flex items-start gap-2">
            <Cpu className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <span>
              Minting issues a non-fungible ERC-721 token bound to the BEL Asset Registry contract with cryptographic metadata provenance.
            </span>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isMinting}
              className="px-5 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {isMinting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Minting Token...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Mint NFT</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-semibold text-emerald-900">ERC-721 NFT #{mintResult.nftId} Minted</h4>
              <p className="text-emerald-700 text-[11px]">
                Immutable asset record added to BEL ledger.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="grid grid-cols-2 gap-2 text-slate-700">
              <div>
                <span className="text-slate-400 block text-[11px]">Asset ID</span>
                <span className="font-mono font-bold text-indigo-700">{mintResult.id}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">NFT Token ID</span>
                <span className="font-mono font-bold text-purple-700">#{mintResult.nftId}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Asset Name</span>
                <span className="font-semibold">{mintResult.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Current Status</span>
                <span className="font-semibold text-emerald-600">{mintResult.status}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Mint Transaction Hash</span>
              <div className="font-mono text-[11px] text-slate-700 bg-white p-2 rounded border border-slate-200 break-all select-all">
                {mintResult.mintTx}
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Contract Address</span>
              <div className="font-mono text-[11px] text-slate-500 bg-white p-1.5 rounded border border-slate-200 truncate">
                {mintResult.contractAddress}
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              onClick={handleClose}
              className="px-5 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
            >
              Done & Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
