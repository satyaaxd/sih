import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Cpu, Sparkles, Filter, ExternalLink, HardDrive } from "lucide-react";
import { AssetCard } from "../../components/UI/AssetCard";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { MintNFTModal } from "../../components/Modals/MintNFTModal";
import { AssignAssetModal } from "../../components/Modals/AssignAssetModal";

export const AssetsNFTPage = () => {
  const navigate = useNavigate();
  const { assets } = useBlockchain();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [isMintModalOpen, setIsMintModalOpen] = useState(false);
  const [assigningAsset, setAssigningAsset] = useState(null);

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.id.toLowerCase().includes(search.toLowerCase()) ||
      asset.department.toLowerCase().includes(search.toLowerCase()) ||
      (asset.assignedEmployeeName && asset.assignedEmployeeName.toLowerCase().includes(search.toLowerCase()));

    const matchesType = typeFilter === "ALL" || asset.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Enterprise Asset / NFT Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tokenize BEL physical hardware, servers, cryptographic tokens, and credentials as verifiable on-chain NFTs.
          </p>
        </div>
        <button
          onClick={() => setIsMintModalOpen(true)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Mint New Asset NFT</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by asset name, ID, or assignee..."
          className="w-full sm:max-w-md"
        />

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-purple-500"
          >
            <option value="ALL">All Asset Types</option>
            <option value="Hardware">Hardware Devices</option>
            <option value="Digital Credential">Digital Credentials</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Security Token">Security Tokens / HSM</option>
            <option value="Laboratory Hardware">Laboratory Equipment</option>
          </select>
        </div>
      </div>

      {/* Asset Cards Grid */}
      {filteredAssets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAssets.map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              onClick={() => navigate(`/admin/assets/${asset.id}`)}
              onAssign={(a) => setAssigningAsset(a)}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
          No asset NFTs match your search or filter criteria.
        </div>
      )}

      {/* Modals */}
      <MintNFTModal
        isOpen={isMintModalOpen}
        onClose={() => setIsMintModalOpen(false)}
      />

      <AssignAssetModal
        isOpen={Boolean(assigningAsset)}
        onClose={() => setAssigningAsset(null)}
        asset={assigningAsset}
      />
    </div>
  );
};
