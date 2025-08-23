import React from "react";
import "./index.css";

const SirohiyaReactsStats = () => {
  const stats = [
    { label: "Instagram Followers", value: "228K", color: "#03c04a" },
    { label: "Avg Story Views", value: "40K+", color: "#fff70d" },
    { label: "Avg Reel Views", value: "100K+", color: "#03c04a" },
    { label: "Engagement Rate", value: "7.8%", color: "#fff70d" },
    { label: "Main Niche", value: "Comedy • Reactions • Memes", color: "#03c04a" },
    { label: "Last 90 Days Total Views", value: "1.48B+", color: "#03c04a" },
    { label: "Last 90 Days Interactions", value: "89.4M+", color: "#fff70d" },
    { label: "Last 90 Days Followers", value: "228,356", color: "#03c04a" },
    { label: "Daily Uploads", value: "8 Reels + 3 Stories", color: "#fff70d" },
  ];

  return (
    <div id="stats" className="py-20 px-4 md:px-10 bg-[#111]">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-500 mb-2">Sirohiya Reacts Stats</h2>
        <p className="text-gray-400 text-sm md:text-base">
          Recent 90 days performance metrics & daily content uploads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-transform duration-300 hover:scale-105 bg-[#1a1a1a] shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <div className="text-white font-medium">{stat.label}</div>
              <div className="font-bold" style={{ color: stat.color }}>{stat.value}</div>
            </div>
            <div className="w-full h-2 rounded-lg overflow-hidden bg-gray-600">
              <div className="h-full" style={{ width: "90%", backgroundColor: stat.color }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center text-gray-400">
        👉 Daily 8 Reels + 3 Stories upload se engagement boost hota hai.
      </div>
    </div>
  );
};

export default SirohiyaReactsStats;
