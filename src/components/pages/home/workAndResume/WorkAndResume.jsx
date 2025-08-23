import React from "react";
import "./index.css";

const WorkAndPromotion = () => {
  const workData = [
    {
      title: "Funny Reactions",
      desc: "Instant reactions on trending reels, fails, and funny content with my unique expression style.",
    },
    {
      title: "Comedy & Roasting",
      desc: "Spicy commentary and light-hearted roasting of viral content and celebrities.",
    },
    {
      title: "Memes & Trends",
      desc: "Keeping up with viral memes, cringe reels, and trending internet moments.",
    },
    {
      title: "Video Editing",
      desc: "Crisp YouTube Shorts & Instagram Reels with smooth cuts, overlays, captions, and timing.",
    },
  ];

  const promotionRates = [
    {
      plan: "Story Promotion",
      price: "₹1,000 – ₹3,000",
      desc: "Single Story or 3 Stories in 24 hrs — best for quick exposure & affordable shoutouts.",
    },
    {
      plan: "Reel Promotion",
      price: "₹4,000 – ₹10,000",
      desc: "Brand/Product mention reel or full dedicated comedy-style promotion reel.",
    },
    {
      plan: "Collab / Reaction Promo",
      price: "₹5,000 – ₹15,000",
      desc: "Reaction, duet, or green screen collab + package option with reels & stories.",
    },
    {
      plan: "Monthly Package",
      price: "₹40,000 – ₹50,000",
      desc: "8 Reels + 10 Stories per month — perfect for long-term brand promotions.",
    },
  ];

  return (
    <div className="py-20 px-4 md:px-10 bg-[#111]">
      {/* Work Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-500 mb-2">
          What I Do on <span className="text-white">Sirohiya Reacts</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          From roasting cringe reels to dropping hilarious reactions — here’s what my channel is all about!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {workData.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-transform duration-300 hover:scale-105 bg-[#1a1a1a] shadow-lg"
          >
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Promotion Rates Section */}
      <div  id="promotion" className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-500 mb-2">
          Promotion & Collaboration Rates
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          With <span className="text-white">226K+ Followers</span>, your brand will reach a massive audience. Choose a plan that fits you best!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {promotionRates.map((rate, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-transform duration-300 hover:scale-105 bg-[#1a1a1a] shadow-lg"
          >
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">{rate.plan}</h3>
            <p className="text-gray-400 text-sm mb-4">{rate.desc}</p>
            <div className="text-white font-bold text-lg">{rate.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkAndPromotion;
