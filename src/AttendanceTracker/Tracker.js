export default function Tracker() {

  const SHIFT_START = 9;  // 9 AM
  const SHIFT_END = 20;   // 8 PM

  const data = [
    { date: "2026-03-16", day: "Mon", checkIn: "09:15", checkOut: "18:45", status: "Present" },
    { date: "2026-03-17", day: "Tue", checkIn: null, checkOut: null, status: "Absent" },
     { date: "2026-03-18", day: "Wed", checkIn: null, checkOut: null, status: "Absent" },
    { date: "2026-03-19", day: "Thu", checkIn: "09:45", checkOut: "20:00", status: "Present" },
    { date: "2026-03-20", day: "Fri", checkIn: "09:45", checkOut: "17:30", status: "Holiday" },
    { date: "2026-03-21", day: "Sat", checkIn: "10:15", checkOut: "14:00", status: "Present" },
    { date: "2026-03-22", day: "Sun", checkIn: null, checkOut: null, status: "Holiday" },
  ];

  // Convert time → percentage
  const getPosition = (time) => {
    if (!time) return 0;

    const [h, m] = time.split(":").map(Number);
    const total = (h * 60 + m) - (SHIFT_START * 60);
    const range = (SHIFT_END - SHIFT_START) * 60;

    return (total / range) * 100;
  };

  // Calculate hours
  const getHours = (inTime, outTime) => {
    if (!inTime || !outTime) return 0;

    const [h1, m1] = inTime.split(":").map(Number);
    const [h2, m2] = outTime.split(":").map(Number);

    const start = h1 * 60 + m1;
    const end = h2 * 60 + m2;

    return ((end - start) / 60).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-4 md:p-6">

      {/* Heading */}
      <h2 className="text-center text-2xl font-semibold mb-6">
        Attendance Tracker
      </h2>

      {/* Container */}
      <div className="bg-white rounded-xl shadow p-4 overflow-x-auto">

        {/* Time Scale */}
        <div className="flex justify-between text-xs text-gray-500 mb-4 px-32 min-w-[700px]">
          <span>9 AM</span>
          <span>11 AM</span>
          <span>1 PM</span>
          <span>3 PM</span>
          <span>5 PM</span>
          <span>7 PM</span>
          <span>8 PM</span>
        </div>

        {/* Rows */}
        {data.map((item, i) => {

          const start = getPosition(item.checkIn);
          const end = getPosition(item.checkOut);
          const hours = getHours(item.checkIn, item.checkOut);

          return (
            <div key={i} className="flex items-center mb-5 min-w-[700px]">

              {/* Day + Date */}
              <div className="w-28">
                <p className="font-medium text-gray-800">
                  {item.day}
                </p>
                <p className="text-xs text-gray-500">
                  {item.date}
                </p>
              </div>

              {/* Timeline */}
              <div className="flex-1 h-5 bg-gray-200 rounded relative mx-4">

                {/* Present */}
                {item.status === "Present" && (
                  <div
                    className="absolute h-5 bg-green-500 rounded"
                    style={{
                      left: `${start}%`,
                      width: `${end - start}%`
                    }}
                  ></div>
                )}

                {/* Holiday */}
                {item.status === "Holiday" && (
                  <div className="absolute inset-0 bg-yellow-300 rounded flex items-center justify-center text-xs font-medium">
                    Holiday
                  </div>
                )}
{/* Absent */}
{item.status === "Absent" && (
  <div className="absolute inset-0 bg-red-200 rounded flex items-center justify-center">
    <span className="text-xs text-red-700 font-medium">
      Absent
    </span>
  </div>
)}
              </div>

              {/* Right Info */}
              <div className="w-40 text-right text-sm">
                <p
                  className={`font-medium ${
                    item.status === "Present"
                      ? "text-green-600"
                      : item.status === "Absent"
                      ? "text-red-500"
                      : "text-yellow-600"
                  }`}
                >
                  {item.status}
                </p>

                {item.checkIn && item.checkOut && (
                  <>
                    <p className="text-xs text-gray-500">
                      {item.checkIn} - {item.checkOut}
                    </p>
                    <p className="text-xs font-semibold text-gray-700">
                      {hours} hrs
                    </p>
                  </>
                )}
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}