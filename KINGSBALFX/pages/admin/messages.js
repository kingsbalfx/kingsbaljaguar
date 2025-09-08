import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { supabase } from "../../lib/supabaseClient";

export default function Messages() {
  const [msg, setMsg] = useState("");
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);
    if (!error) setItems(data || []);
  }

  async function saveMessage() {
    const { data, error } = await supabase
      .from("messages")
      .insert([{ content: msg }]);
    if (!error) {
      setMsg("");
      fetchMessages();
    } else {
      alert("Unable to save message: " + error.message);
    }
  }

  return (
    <>
      <Header />
      <main className="container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-4">Landing Page Messages</h2>
        <div className="mb-4">
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-full p-3 bg-gray-900 rounded"
            rows={4}
          />
          <div className="mt-2">
            <button
              onClick={saveMessage}
              className="px-4 py-2 bg-green-600 rounded"
            >
              Save
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Recent messages</h3>
          <ul>
            {items.map((it) => (
              <li key={it.id} className="mb-2 text-gray-300">
                {it.content}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
