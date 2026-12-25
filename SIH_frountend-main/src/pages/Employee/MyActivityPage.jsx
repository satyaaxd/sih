import React from "react";
import { Activity, Clock, ShieldCheck } from "lucide-react";
import { DataTable } from "../../components/UI/DataTable";

export const MyActivityPage = () => {
  const myActivities = [
    {
      id: "1",
      event: "NFT Asset Assigned",
      entity: "BEL-LAP-001 (ThinkPad P14s - NFT #102)",
      txHash: "0x8a3a2b1c4e9f7d01823456789abcdef0123456789abcdef0123456789abcdef0",
      shortHash: "0x8a3A...1132",
      timestamp: "2 days ago",
      status: "Confirmed"
    },
    {
      id: "2",
      event: "NFT Asset Assigned",
      entity: "BEL-ID-023 (Smart Identity Card - NFT #103)",
      txHash: "0x91bc44fa0012e87901abcdef7766554433221100fedcba9876543210abcdef12",
      shortHash: "0x91bc...ef12",
      timestamp: "3 days ago",
      status: "Confirmed"
    },
    {
      id: "3",
      event: "DID Identity Verified",
      entity: "did:securechain:466a1e4e9b72a4c18f0e52b610c3d9a1",
      txHash: "0xbb2233445566778899aabbccddeeff00112233445566778899aabbccddeeff11",
      shortHash: "0xbb22...ff11",
      timestamp: "15 Mar 2024",
      status: "Confirmed"
    }
  ];

  const columns = [
    {
      header: "Activity Event",
      render: (a) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{a.event}</div>
          <div className="text-[11px] text-slate-500 font-mono">{a.entity}</div>
        </div>
      )
    },
    {
      header: "Tx Hash",
      render: (a) => (
        <span className="font-mono text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
          {a.shortHash}
        </span>
      )
    },
    {
      header: "Timestamp",
      render: (a) => <span className="text-slate-500 text-xs">{a.timestamp}</span>
    },
    {
      header: "Status",
      render: (a) => (
        <span className="inline-flex items-center gap-1 font-semibold text-xs text-emerald-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {a.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Personal Identity Activity History</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Immutable cryptographic timeline of events linked to your decentralized identity.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={myActivities}
        keyField="id"
        emptyTitle="No Activity"
        emptyDescription="No personal identity events recorded."
      />
    </div>
  );
};
