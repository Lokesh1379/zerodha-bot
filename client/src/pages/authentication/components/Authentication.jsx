import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function KiteAuthForm() {
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const navigateTo = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!apiKey || !apiSecret) {
      alert("Please enter both API Key and Secret.");
      return;
    }

    console.log("Kite Credentials:", { apiKey, apiSecret });
    setApiKey("");
    setApiSecret("");
    try {
      const response = await axios.post(
        `http://localhost:3000/api/v1/auth/init`,
        {
          apiKey,
          apiSecret,
        }
      );
      if (response.data?.loginUrl) {
        // console.log(response.data?.loginUrl);
        sessionStorage.setItem("loginUrl", response.data?.loginUrl);
        navigateTo("/kite/callback");
      }
    } catch (err) {
      console.error("Error during authentication initiation:", err);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-xl font-bold mb-4">Enter Zerodha API Credentials</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">API Key</label>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter your API Key"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">API Secret</label>
          <input
            type="password"
            value={apiSecret}
            onChange={(e) => setApiSecret(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter your API Secret"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
