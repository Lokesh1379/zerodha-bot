import {
  User,
  Mail,
  Briefcase,
  Building2,
  ShoppingBag,
  FileText,
  ChevronRight,
  ExternalLink,
  Edit3,
  Shield,
  Activity,
  CreditCard,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function KiteUserProfile({ profile }) {
  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-2xl overflow-hidden border border-gray-700">
          <div className="p-1 bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="bg-gray-800 rounded-xl p-8 text-center">
              <div className="mx-auto w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-lg font-medium text-white">
                No user profile loaded
              </p>
              <p className="text-gray-400 mt-2">
                Please select a user to view their profile
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4 flex items-center justify-center">
      <div className="w-full max-w-lg bg-gray-800 shadow-2xl rounded-2xl overflow-hidden border border-gray-700">
        {/* Header with gradient background */}
        <div className="p-1 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="bg-gray-800 rounded-t-xl p-6 text-white">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={profile.avatar_url}
                  alt={profile.user_name}
                  className="w-16 h-16 rounded-full border-4 border-gray-700/80 shadow-lg"
                />
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-gray-800"></div>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  {profile.user_name}
                  <span className="text-xs font-normal bg-gray-700 px-2 py-1 rounded-full">
                    @{profile.user_shortname}
                  </span>
                </h2>
                <p className="text-sm text-gray-300 mt-1 flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-blue-400" />
                  {profile.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="p-6 space-y-6">
          {/* User details card */}
          <div className="bg-gray-700 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              Account Details
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-600">
                <div className="flex items-center gap-2 text-gray-300">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                  <span>User Type</span>
                </div>
                <span className="font-medium text-white">
                  {profile.user_type}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-600">
                <div className="flex items-center gap-2 text-gray-300">
                  <Building2 className="w-5 h-5 text-orange-400" />
                  <span>Broker</span>
                </div>
                <span className="font-medium text-white">{profile.broker}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <div className="flex items-center gap-2 text-gray-300">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span>Order Types</span>
                </div>
                <div className="flex gap-1">
                  {profile.order_types.map((ot, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-900/50 text-blue-300 text-xs font-medium rounded-full"
                    >
                      {ot}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Exchanges section */}
          <div className="bg-gray-700 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-purple-400" /> Exchanges
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.exchanges.map((ex, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-gradient-to-r from-purple-900/40 to-purple-800/30 text-purple-300 text-sm font-medium rounded-lg shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 flex items-center gap-2"
                >
                  {ex} <ExternalLink className="w-3 h-3" />
                </span>
              ))}
            </div>
          </div>

          {/* Products section */}
          <div className="bg-gray-700 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-400" /> Products
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.products.map((p, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-gradient-to-r from-green-900/40 to-green-800/30 text-green-300 text-sm font-medium rounded-lg shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Additional info section */}
          <div className="bg-gray-700 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-400" /> Account Info
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 p-3 rounded-lg">
                <p className="text-xs text-gray-400">Member ID</p>
                <p className="text-white font-medium">
                  {profile.member_id || "N/A"}
                </p>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-lg">
                <p className="text-xs text-gray-400">Account Since</p>
                <p className="text-white font-medium">
                  {profile.account_since || "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            <Link
              to="/expiry"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700"
            >
              View Full Profile <ChevronRight className="w-4 h-4" />
            </Link>
            <button className="px-4 bg-gray-700 text-gray-300 py-3 rounded-lg font-medium shadow-sm hover:bg-gray-600 transition-colors flex items-center">
              <Edit3 className="w-4 h-4 mr-1" /> Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
