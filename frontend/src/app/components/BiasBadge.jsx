import { CheckCircle,AlertCircle } from "lucide-react";

export default function BiasBadge({ score }) {
  let label = 'Low Risk';
  let color = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  let icon = <CheckCircle className="w-4 h-4" />;
  
  if (score >= 0.5 && score < 0.8) {
    label = 'Medium Risk';
    color = 'text-amber-700 bg-amber-50 border-amber-200';
    icon = <AlertCircle className="w-4 h-4" />;
  } else if (score >= 0.8) {
    label = 'High Risk';
    color = 'text-red-700 bg-red-50 border-red-200';
    icon = <AlertCircle className="w-4 h-4" />;
  }
  
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${color}`}>
      {icon}
      <span>{label}</span>
      <span className="opacity-60">({(score * 100).toFixed(0)}%)</span>
    </div>
  );
}
