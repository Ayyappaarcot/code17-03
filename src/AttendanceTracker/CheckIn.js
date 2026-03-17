export default function CheckIn() {
  const now = new Date();

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-green-500 py-4">
          <h2 className="text-center text-white text-lg font-semibold">
            Login (Check-In)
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
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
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
              Notes
            </label>
            <textarea
              rows="5"
              placeholder="Enter your work plan or notes..."
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
            />
          </div>

          {/* Button */}
          <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-md font-medium transition">
            Submit Check-In
          </button>

        </div>
      </div>
    </div>
  );
}