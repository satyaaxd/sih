import React, { useState } from "react";
import { HardDrive, Search, Filter } from "lucide-react";
import { AssetCard } from "../../components/UI/AssetCard";
import { SearchBar } from "../../components/UI/SearchBar";
import { useBlockchain } from "../../context/BlockchainContext";
import { AssignAssetModal } from "../../components/Modals/AssignAssetModal";

export const ManagerAssetsPage = () => {
  const { assets } = useBlockchain();
  const [search, setSearch] = useState("");
  const [assigningAsset, setAssigningAsset] = useState(null);

  const engineeringAssets = assets.filter(
    (a) => a.department === "Engineering" || !a.assignedTo
  );

  const filtered = engineeringAssets.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase()) ||
    (a.assignedEmployeeName && a.assignedEmployeeName.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Department Asset Allocation</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage hardware devices, workstations, and test fixtures assigned to Engineering staff.
        </p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search department assets by name, ID, or assignee..."
        className="w-full sm:max-w-md"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((asset) => (
          <AssetCard
            key={asset.id}
            asset={asset}
            onAssign={(a) => setAssigningAsset(a)}
          />
        ))}
      </div>

      <AssignAssetModal
        isOpen={Boolean(assigningAsset)}
        onClose={() => setAssigningAsset(null)}
        asset={assigningAsset}
      />
    </div>
  );
};
