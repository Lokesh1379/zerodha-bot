import { Routes, Route } from "react-router-dom";
import KiteAuthForm from "./pages/authentication/components/Authentication";
import KiteCallback from "./pages/kite/components/KIteCallback";
import Profile from "./pages/profile/components/Profile";
import NiftyExpirySelector from "./pages/Expirydates/components/NiftyExpiryDates";
import NiftyOptions from "./pages/Expirydates/components/StrikPrice";
import ProfilePage from "./pages/profile";
import TestComponent from "./testing";
import TradingOptions from "./pages/tradingOptions";

export default function Root() {
  return (
    <Routes>
      <Route path="/" element={<KiteAuthForm />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/kite/callback" element={<KiteCallback />} />
      <Route path="/expiry" element={<NiftyOptions />} />
      <Route path="/testing" element={<ProfilePage />} />
      <Route path="/test" element={<TradingOptions />} />
    </Routes>
  );
}
