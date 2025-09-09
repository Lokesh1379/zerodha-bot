import {
  User,
  Mail,
  Briefcase,
  Building2,
  ShoppingBag,
  FileText,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

export default function KiteUserProfile({ profile }) {
  if (!profile) {
    return (
      <div className="p-8 text-center text-gray-500 bg-white rounded-2xl shadow-lg">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-lg font-medium">No user profile loaded</p>
        <p className="text-sm mt-1">
          Please select a user to view their profile
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={profile.avatar_url}
              alt={profile.user_name}
              className="w-16 h-16 rounded-full border-4 border-white/30 shadow-lg"
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold flex items-center gap-2">
              {profile.user_name}
              <span className="text-xs font-normal bg-white/20 px-2 py-1 rounded-full">
                @{profile.user_shortname}
              </span>
            </h2>
            <p className="text-sm text-white/90 mt-1 flex items-center">
              <Mail className="w-4 h-4 mr-1" />
              {profile.email}
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="p-6 space-y-6">
        {/* User details card */}
        <div className="bg-gray-50 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Account Details
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-600">
                <Briefcase className="w-5 h-5 text-purple-500" />
                <span>User Type</span>
              </div>
              <span className="font-medium">{profile.user_type}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-600">
                <Building2 className="w-5 h-5 text-orange-500" />
                <span>Broker</span>
              </div>
              <span className="font-medium">{profile.broker}</span>
            </div>

            <div className="flex justify-between items-center py-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FileText className="w-5 h-5 text-blue-500" />
                <span>Order Types</span>
              </div>
              <div className="flex gap-1">
                {profile.order_types.map((ot, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                  >
                    {ot}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Exchanges section */}
        <div className="bg-gray-50 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" /> Exchanges
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.exchanges.map((ex, idx) => (
              <span
                key={idx}
                className="px-3 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 text-sm font-medium rounded-lg shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 flex items-center gap-2"
              >
                {ex} <ExternalLink className="w-3 h-3" />
              </span>
            ))}
          </div>
        </div>

        {/* Products section */}
        <div className="bg-gray-50 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide flex items-center gap-2">
            <FileText className="w-4 h-4" /> Products
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.products.map((p, idx) => (
              <span
                key={idx}
                className="px-3 py-2 bg-gradient-to-r from-green-50 to-green-100 text-green-700 text-sm font-medium rounded-lg shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
            View Full Profile <ChevronRight className="w-4 h-4" />
          </button>
          <button className="px-4 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium shadow-sm hover:bg-gray-200 transition-colors">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
