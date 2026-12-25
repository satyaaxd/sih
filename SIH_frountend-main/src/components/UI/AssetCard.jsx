import React from "react";
import { Laptop, CreditCard, Server, ShieldCheck, Cpu, Key } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

export const AssetCard = ({ asset, onClick, onAssign = null }) => {
  const getAssetIcon = (type, category) => {
    const t = `${type} ${category}`.toLowerCase();
    if (t.includes("laptop") || t.includes("computing")) return Laptop;
    if (t.includes("id card") || t.includes("credential")) return CreditCard;
    if (t.includes("server") || t.includes("infrastructure")) return Server;
    if (t.includes("key") || t.includes("token")) return Key;
    if (t.includes("radar") || t.includes("testing")) return Cpu;
    return ShieldCheck;
  };

  const IconComponent = getAssetIcon(asset.type, asset.category);

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col"
    >
      {/* Top Media / Header Area */}
      <div className="relative h-36 bg-slate-900 overflow-hidden flex items-center justify-center">
        {asset.image ? (
          <img
            src={asset.image}
            alt={asset.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-85"
          />
        ) : (
          <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400">
            <IconComponent className="w-8 h-8" />
          </div>
        )}
        <div className="absolute top-2.5 right-2.5">
          <StatusBadge status={asset.status} />
        </div>
        <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-xs text-[11px] font-mono text-indigo-300 border border-slate-700">
          NFT #{asset.nftId}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-mono font-semibold text-indigo-600">{asset.id}</span>
            <span>{asset.department}</span>
          </div>
          <h4 className="text-sm font-semibold text-slate-900 line-clamp-1 mb-2 group-hover:text-indigo-600 transition-colors">
            {asset.name}
          </h4>
          <p className="text-xs text-slate-500 line-clamp-2 mb-3">
            {asset.specs || "Standard BEL enterprise provisioned hardware asset."}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <div className="text-slate-500">
            Assigned: <span className="font-medium text-slate-800">{asset.assignedEmployeeName || "Unassigned"}</span>
          </div>
          {onAssign && !asset.assignedTo && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAssign(asset);
              }}
              className="px-2.5 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
            >
              Assign
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
