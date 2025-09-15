import React, { useEffect, useState } from "react";
import axios from "axios";

export default function NiftyOptions() {
  const [expiries, setExpiries] = useState([]);
  const [selectedExpiry, setSelectedExpiry] = useState("");
  const [options, setOptions] = useState([]);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(false);

  const [minStrike, setMinStrike] = useState(0);
  const [maxStrike, setMaxStrike] = useState(0);
  const [selectedRange, setSelectedRange] = useState([0, 0]);

  // Fetch expiries
  useEffect(() => {
    const fetchExpiries = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/nifty-expiries"
        );
        console.log(res.data.expiries);
        setExpiries(res.data.expiries || []);
      } catch (err) {
        console.error("Error fetching expiries:", err.message);
      }
    };
    fetchExpiries();
  }, []);

  // Fetch options + LTP
  const fetchOptions = async (expiry) => {
    console.log("enterre");
    if (!expiry) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/nifty-options?expiry=${expiry}`
      );
      const opts = res.data.options || [];
      setOptions(opts);
      console.log(opts);
      if (opts.length > 0) {
        const strikes = opts.map((o) => o.strike);
        const min = Math.min(...strikes);
        const max = Math.max(...strikes);
        setMinStrike(min);
        setMaxStrike(max);

        const atm = strikes[Math.floor(strikes.length / 2)];
        setSelectedRange([atm - 500, atm + 500]);
        console.log("executed");
        // Fetch LTPs
        const symbols = opts.map((o) => `NFO:${o.tradingsymbol}`);
        const priceRes = await axios.post(
          "http://localhost:3000/api/v1/option-prices",
          { symbols }
        );

        const priceMap = {};
        priceRes.data.prices.forEach((p) => {
          priceMap[p.symbol.replace("NFO:", "")] = p.ltp;
        });
        // console.log(priceMap);
        setPrices(priceMap);
      }
    } catch (err) {
      console.error("Error fetching options:", err.message);
    } finally {
      setLoading(false);
    }
  };

  // Filter by strike range
  const filteredOptions = options.filter(
    (opt) => opt.strike >= selectedRange[0] && opt.strike <= selectedRange[1]
  );

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-xl font-bold mb-4">NIFTY 50 Options with LTP</h2>

      {/* Expiry Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Select Expiry</label>
        <select
          value={selectedExpiry}
          onChange={(e) => {
            setSelectedExpiry(e.target.value);
            console.log(e.target.value);
            fetchOptions(e.target.value);
          }}
          className="w-full border rounded-lg p-2"
        >
          <option value="">-- Choose Expiry Date --</option>
          {expiries.map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
      </div>

      {/* Options Table */}
      {loading ? (
        <p className="text-blue-600">Loading options...</p>
      ) : filteredOptions.length > 0 ? (
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2 text-left">Tradingsymbol</th>
              <th className="border p-2 text-left">Strike Price</th>
              <th className="border p-2 text-left">Type</th>
              <th className="border p-2 text-left">LTP</th>
            </tr>
          </thead>
          <tbody>
            {filteredOptions.map((opt) => (
              <tr key={opt.tradingsymbol}>
                <td className="border p-2">{opt.tradingsymbol}</td>
                <td className="border p-2">{opt.strike}</td>
                <td
                  className={`border p-2 font-semibold ${
                    opt.instrument_type === "CE"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {opt.instrument_type}
                </td>
                <td className="border p-2">
                  {prices[opt.tradingsymbol] ?? "--"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        selectedExpiry && <p className="text-gray-600">No options found.</p>
      )}
    </div>
  );
}
