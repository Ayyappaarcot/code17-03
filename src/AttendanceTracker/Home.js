import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      {/* Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">

        {/* Check-In Card */}
        <div
          onClick={() => navigate("/check-in")}
          className="bg-gradient-to-br from-green-100 to-green-200 border border-green-300 p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition"
        >
          <h2 className="text-lg font-semibold text-green-800">
            Login (Check-In)
          </h2>
          <p className="text-sm text-green-700 mt-2">
            Start your work day by checking in
          </p>

          <div className="mt-4 text-green-900 font-bold">
            ➜ Click to Check-In
          </div>
        </div>

        {/* Check-Out Card */}
        <div
          onClick={() => navigate("/check-out")}
          className="bg-gradient-to-br from-red-100 to-red-200 border border-red-300 p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition"
        >
          <h2 className="text-lg font-semibold text-red-800">
            Logout (Check-Out)
          </h2>
          <p className="text-sm text-red-700 mt-2">
            End your work day by checking out
          </p>

          <div className="mt-4 text-red-900 font-bold">
            ➜ Click to Check-Out
          </div>
        </div>

        {/* Tracker Card */}
        <div
          onClick={() => navigate("/tracker")}
          className="bg-gradient-to-br from-blue-100 to-blue-200 border border-blue-300 p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition"
        >
          <h2 className="text-lg font-semibold text-blue-800">
            Attendance Tracker
          </h2>
          <p className="text-sm text-blue-700 mt-2">
            View your attendance timeline & reports
          </p>

          <div className="mt-4 text-blue-900 font-bold">
            ➜ View Tracker
          </div>
        </div>

      </div>
    </div>
  );
}