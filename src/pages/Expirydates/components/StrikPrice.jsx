import React, { useEffect, useState } from "react";
import axios from "axios";

export default function NiftyOptions() {
  const [expiries, setExpiries] = useState([]);
  const [selectedExpiry, setSelectedExpiry] = useState("");
  const [options, setOptions] = useState([]);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(false);
  const [atmStrike, setAtmStrike] = useState(0);
  const [range, setRange] = useState(500);

  // Fetch expiries
  useEffect(() => {
    const fetchExpiries = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/nifty-expiries"
        );
        setExpiries(res.data.expiries || []);
      } catch (err) {
        console.error("Error fetching expiries:", err.message);
      }
    };
    fetchExpiries();
  }, []);

  // Fetch options + LTP
  const fetchOptions = async (expiry) => {
    if (!expiry) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/nifty-options?expiry=${expiry}`
      );
      const opts = res.data.options || [];
      setOptions(opts);

      if (opts.length > 0) {
        const strikes = opts.map((o) => o.strike);
        const atm = strikes[Math.floor(strikes.length / 2)];
        setAtmStrike(atm);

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
        setPrices(priceMap);
      }
    } catch (err) {
      console.error("Error fetching options:", err.message);
    } finally {
      setLoading(false);
    }
  };

  // Group options by strike price
  const optionsByStrike = {};
  options.forEach((opt) => {
    if (!optionsByStrike[opt.strike]) {
      optionsByStrike[opt.strike] = {};
    }
    optionsByStrike[opt.strike][opt.instrument_type] = {
      ...opt,
      ltp: prices[opt.tradingsymbol],
    };
  });

  // Filter strikes within range
  const minStrike = atmStrike - range;
  const maxStrike = atmStrike + range;
  const filteredStrikes = Object.keys(optionsByStrike)
    .map(Number)
    .filter((strike) => strike >= minStrike && strike <= maxStrike)
    .sort((a, b) => a - b);

  const handleTrade = async (symbol, side) => {
    try {
      const res = await axios.post("http://localhost:3000/api/v1/trade", {
        symbol,
        side,
      });
      // alert(`✅ Trade placed: ${side} ${symbol}`);
    } catch (err) {
      console.log(err);
      alert(`❌ Trade failed: ${err.response?.data?.error || err.message}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-800">
        NIFTY 50 Options Chain
      </h2>

      {/* Expiry Selector */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow">
        <label className="block text-sm font-medium mb-2 text-gray-700">
          Select Expiry Date
        </label>
        <select
          value={selectedExpiry}
          onChange={(e) => {
            setSelectedExpiry(e.target.value);
            fetchOptions(e.target.value);
          }}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">-- Choose Expiry Date --</option>
          {expiries.map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
      </div>

      {/* Range Selector */}
      {selectedExpiry && (
        <div className="mb-6 bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Strike Range: ±{range} around ATM ({atmStrike})
          </label>
          <input
            type="range"
            min="100"
            max="1000"
            step="100"
            value={range}
            onChange={(e) => setRange(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>100</span>
            <span>500</span>
            <span>1000</span>
          </div>
        </div>
      )}

      {/* Options Table */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredStrikes.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left font-semibold text-gray-700">
                  CALLS
                </th>
                <th className="p-3 text-center font-semibold text-gray-700">
                  Strike Price
                </th>
                <th className="p-3 text-right font-semibold text-gray-700">
                  PUTS
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStrikes.map((strike) => (
                <tr
                  key={strike}
                  className="border-t border-gray-200 hover:bg-blue-50"
                >
                  <td className="p-3">
                    {optionsByStrike[strike].CE ? (
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-red-600 font-medium">
                          {optionsByStrike[strike].CE.ltp || "--"}
                        </span>
                        <span className="text-xs text-gray-500">
                          {optionsByStrike[strike].CE.tradingsymbol}
                        </span>
                        {/* Trade Buttons */}
                        <button
                          onClick={() =>
                            handleTrade(
                              optionsByStrike[strike].CE.tradingsymbol,
                              "BUY"
                            )
                          }
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs"
                        >
                          BUY
                        </button>
                        <button
                          onClick={() =>
                            handleTrade(
                              optionsByStrike[strike].CE.tradingsymbol,
                              "SELL"
                            )
                          }
                          className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                        >
                          SELL
                        </button>
                      </div>
                    ) : (
                      <div className="text-gray-400">--</div>
                    )}
                  </td>

                  <td className="p-3 text-center font-bold">{strike}</td>
                  <td className="p-3">
                    {optionsByStrike[strike].PE ? (
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {optionsByStrike[strike].PE.tradingsymbol}
                        </span>
                        <span className="text-green-600 font-medium">
                          {optionsByStrike[strike].PE.ltp || "--"}
                        </span>
                        {/* Trade Buttons */}
                        <button
                          onClick={() =>
                            handleTrade(
                              optionsByStrike[strike].PE.tradingsymbol,
                              "BUY"
                            )
                          }
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs"
                        >
                          BUY
                        </button>
                        <button
                          onClick={() =>
                            handleTrade(
                              optionsByStrike[strike].PE.tradingsymbol,
                              "SELL"
                            )
                          }
                          className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                        >
                          SELL
                        </button>
                      </div>
                    ) : (
                      <div className="text-gray-400">--</div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        selectedExpiry && (
          <div className="text-center p-8 bg-white rounded-lg shadow">
            <p className="text-gray-600">
              No options found for the selected range.
            </p>
          </div>
        )
      )}
    </div>
  );
}
