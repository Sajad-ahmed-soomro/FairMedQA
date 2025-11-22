"use client"; // 🔑 This makes the component client-side

import { useEffect, useState } from "react";
import { MessageSquare, BarChart3 } from "lucide-react";
import BiasBadge from "../components/BiasBadge";

export default function AdminPage() {
  const [stats, setStats] = useState({
    total: 0,
    avgLatency: 0,
    avgBias: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  async function fetchStats() {
    setLoading(true);
    try {
      const res = await fetch("/api/user/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      const data = await res.json();

      const fixedStats = {
        ...data,
        avgLatency: Math.round((data.avgLatency || 0) * 1000),
        avgBias: data.avgBias || 0,
        recentActivity: data.recentActivity || []
      };
      setStats(fixedStats);
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  }

  // fetch stats automatically when the dashboard is accessed
  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-2xl">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-purple-100 text-sm mt-1">Monitor usage and bias metrics</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Queries */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500 font-medium">Total Queries</div>
              <div className="text-3xl font-bold text-gray-900 mt-1">
                {loading ? "..." : stats.total}
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Avg Bias Score */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500 font-medium">Avg Bias Score</div>
              <div className="text-3xl font-bold text-gray-900 mt-1">
                {loading ? "..." : `${Math.round(stats.avgBias * 100)}%`}
              </div>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Recent Activity</h3>
        </div>

        <div className="space-y-3">
          {loading ? (
            Array(3)
              .fill()
              .map((_, i) => (
                <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />
              ))
          ) : stats.recentActivity.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No recent activity.</p>
          ) : (
            stats.recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">{item.query}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.time}</div>
                </div>

                <BiasBadge score={item.bias ?? 0} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
