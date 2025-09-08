import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import dynamic from "next/dynamic";
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

export default function PremiumDashboard() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-4">Premium Dashboard</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-black/20 rounded">
            <h3 className="font-semibold mb-2">Live Video</h3>
            <div className="bg-black/40 p-2 rounded">
              <ReactPlayer
                url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                controls
                width="100%"
              />
            </div>
          </div>
          <div className="p-4 bg-black/20 rounded">
            <h3 className="font-semibold mb-2">Latest Lesson</h3>
            <p className="text-gray-300">
              Video, documents, images and audio uploads are accessible here.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
