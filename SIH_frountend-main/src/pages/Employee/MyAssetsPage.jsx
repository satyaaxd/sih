import React, { useState } from "react";
import { HardDrive, Search, Filter } from "lucide-react";
import { AssetCard } from "../../components/UI/AssetCard";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { useAuth } from "../../context/AuthContext";

export const MyAssetsPage = () => {
  const { assets } = useBlockchain();
  const { currentUser } = useAuth();
  const [search, setSearch] = useState("");

  const myAssets = assets.filter(
    (a) => a.assignedTo === "BEL0123" || a.assignedTo === currentUser?.id
  );

  const filtered = myAssets.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">My Assigned Assets & Tokenized Hardware</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Verifiable on-chain inventory of hardware laptops, security keys, and smart credentials assigned to your DID.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search my assets..."
        className="w-full sm:max-w-md"
      />

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
          No assets assigned to your identity.
        </div>
      )}
    </div>
  );
};
