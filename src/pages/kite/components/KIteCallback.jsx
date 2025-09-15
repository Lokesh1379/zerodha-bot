import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAccessToken, setRequestToken } from "../../../features/userProfile";
import { CgRedo } from "react-icons/cg";

export default function KiteCallback() {
  const navigateTo = useNavigate();
  const dispatch = useDispatch();
  const { loginUrl } = useSelector((state) => state.userProfile);
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Processing authentication...");
  const [error, setError] = useState(null);
  const exchangeToken = async () => {
    try {
      const requestToken = searchParams.get("request_token");
      console.log(requestToken);

      if (!requestToken) {
        setError("No request token found in URL. Please try again.");
        console.error("❌ No request_token found in URL.");
        return;
      }

      setStatus("Exchanging token for access...");

      const response = await axios.post(
        "http://localhost:3000/api/v1/auth/callback",
        { requestToken }
      );

      // console.log("✅ Access Token Response:", response.data);
      dispatch(setRequestToken(requestToken));
      dispatch(setAccessToken(response.data?.accessToken));

      setStatus("Authentication successful! Redirecting...");

      // Small delay to show success message
      setTimeout(() => {
        navigateTo("/profile");
      }, 1500);
    } catch (err) {
      const errorMsg = "Error exchanging request token. Please try again.";
      setError(errorMsg);
      console.error("❌ Error exchanging request token:", err);
    }
  };
  useEffect(() => {
    exchangeToken();
  }, [searchParams, dispatch, navigateTo]);

  const handleAutenticate = () => {
    navigateTo(loginUrl);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-2xl overflow-hidden border border-gray-700">
        <div className="p-1 ">
          <div className="bg-gray-800 rounded-xl p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white">
                Complete Authentication
              </h2>
              <p className="text-gray-400 mt-2">
                Please authenticate to complete your login
              </p>
            </div>

            <div className="space-y-6">
              {/* Status indicator */}
              {/* <div className="flex flex-col items-center">
                {!error ? (
                  <>
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                    <p className="text-gray-300 text-center">{status}</p>
                  </>
                ) : (
                  <>
                    <div className="rounded-full h-12 w-12 bg-red-500 flex items-center justify-center mb-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <p className="text-red-400 text-center">{error}</p>
                  </>
                )}
              </div> */}

              {/* Fallback link */}
              <div className="text-center">
                <Link
                  to={loginUrl}
                  className="bg-green-500 w-full p-2 text-white font-semibold rounded-md"
                >
                  Authenticate
                </Link>
              </div>
            </div>

            <div className="mt-8 bg-gray-900 rounded-lg p-4">
              <h3 className="text-sm text-center underline font-medium text-gray-400 mb-2">
                Note
              </h3>
              <p className="text-xs text-gray-500">
                This process securely exchanges your request token for an access
                token that will be used for API authentication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
