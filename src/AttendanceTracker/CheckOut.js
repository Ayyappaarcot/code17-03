export default function CheckOut() {
  const now = new Date();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-red-500 py-4">
          <h2 className="text-center text-white text-lg font-semibold">
            Logout (Check-Out)
          </h2>
        </div>

        {/* Form */}
        <div className="p-6">

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Employee Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Date */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Date
            </label>
            <input
              value={now.toLocaleDateString()}
              readOnly
              className="w-full px-3 py-2 border rounded-md bg-gray-100 text-gray-500"
            />
          </div>

          {/* Time */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Time
            </label>
            <input
              value={now.toLocaleTimeString()}
              readOnly
              className="w-full px-3 py-2 border rounded-md bg-gray-100 text-gray-500"
            />
          </div>

          {/* Notes */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Work Summary
            </label>
            <textarea
              rows="5"
              placeholder="Enter your work summary..."
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
            />
          </div>

          {/* Button */}
          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-md font-medium transition">
            Submit Check-Out
          </button>

        </div>
      </div>
    </div>
  );
}