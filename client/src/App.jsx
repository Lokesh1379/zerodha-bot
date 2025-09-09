import { Routes, Route } from "react-router-dom";
import KiteAuthForm from "./pages/authentication/components/Authentication";
import KiteCallback from "./pages/kite/components/KIteCallback";
import Profile from "./pages/profile/components/Profile";

export default function Root() {
  return (
    <Routes>
      <Route path="/" element={<KiteAuthForm />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/kite/callback" element={<KiteCallback />} />
    </Routes>
  );
}
