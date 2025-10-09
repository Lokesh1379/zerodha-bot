import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import KiteUserProfile from "./UserProfile";
import { useSelector } from "react-redux";

export default function Profile() {
  const [searchParams] = useSearchParams();
  const [profile, setProfile] = useState(null);
  const { requestToken } = useSelector((state) => state.userProfile);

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

  return (
    <div className="p-6 bg-white shadow-md rounded-xl max-w-md mx-auto mt-10">
      <button className="border px-3 py-2 " onClick={completeLogin}>
        Get profile
      </button>
      <KiteUserProfile profile={profile} />
    </div>
  );
}
