import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

export default function KiteCallback() {
  const [searchParams] = useSearchParams();
  const [url, setUrl] = useState("");
  useEffect(() => {
    const url = sessionStorage.getItem("loginUrl") || "/";
    setUrl(url);
    const exchangeToken = async () => {
      try {
        const requestToken = searchParams.get("request_token");

        if (!requestToken) {
          console.error("❌ No request_token found in URL.");
          return;
        }

        const response = await axios.post(
          "http://localhost:3000/api/v1/auth/callback",
          { requestToken }
        );
        sessionStorage.setItem("requestToken", requestToken);
        sessionStorage.setItem("accessToken", response.data?.accessToken);
        console.log("✅ Access token stored:", response.data);
        alert("Login successful!");
      } catch (err) {
        console.error("❌ Error exchanging request token:", err);
      }
    };

    exchangeToken();
  }, [searchParams]);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold">Kite Callback Page</h2>
      <p>Completing login... please wait.</p>
      <Link className="text-blue-600" to={url}>
        Click here..
      </Link>
      {/* <span className="underline">url:</span>
      <span>{url}</span> */}
    </div>
  );
}
