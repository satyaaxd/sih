import React from "react";

export const StatCard = ({ title, value, badge, badgeType = "neutral", subtitle, icon: Icon, color = "indigo" }) => {
  const getBadgeStyle = () => {
    if (badgeType === "warning") return "bg-amber-50 text-amber-700 border-amber-200";
    if (badgeType === "danger") return "bg-rose-50 text-rose-700 border-rose-200";
    if (badgeType === "success") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    return "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs transition-all hover:border-slate-300">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        {badge && (
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${getBadgeStyle()}`}>
            {badge}
          </span>
        )}
        {Icon && !badge && (
          <div className="p-2 rounded-lg bg-slate-50 text-slate-600">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between mt-1">
        <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
        {subtitle && <span className="text-xs text-slate-500 font-medium">{subtitle}</span>}
      </div>
    </div>
  );
};
