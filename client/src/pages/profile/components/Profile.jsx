import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import KiteUserProfile from "./UserProfile";

export default function Profile() {
  const [searchParams] = useSearchParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const requestToken =
      sessionStorage.getItem("requestToken") ||
      searchParams.get("request_token");

    async function completeLogin() {
      try {
        if (requestToken) {
          const res = await axios.get(
            "http://localhost:3000/api/v1/auth/profile"
          );
          setProfile(res.data);
          console.log(res);
        }
      } catch (err) {
        console.error("❌ Login or profile fetch failed:", err);
      }
    }

    completeLogin();
  }, [searchParams]);

  if (!profile) {
    return (
      <div className="p-4">
        <h2 className="text-lg font-bold">Completing Zerodha Login...</h2>
        <p>Please wait, fetching your profile...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white shadow-md rounded-xl max-w-md mx-auto mt-10">
      <KiteUserProfile profile={profile} />
    </div>
  );
}
