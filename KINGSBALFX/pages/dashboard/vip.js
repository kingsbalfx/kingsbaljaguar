import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function VipDashboard() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-4">VIP Dashboard</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-black/20 rounded">
            <h3 className="font-semibold mb-2">VIP Live Video</h3>
            <div className="bg-black/40 p-2 rounded">
              Private live stream area (configure via Admin)
            </div>
          </div>
          <div className="p-4 bg-black/20 rounded">
            <h3 className="font-semibold mb-2">Trading Signals & Challenges</h3>
            <p className="text-gray-300">
              Weekly signals, challenge leaderboard and VIP-only lessons.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
