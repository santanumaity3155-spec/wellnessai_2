"use client";

export default function DashboardPage() {
  return (
    <div className="p-6">



      {/* Title */}
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Main Content */}
      <div className="flex gap-6">

        {/* Recent Chats */}
        <div className="bg-cyan-200 p-4 rounded-xl w-1/3">
          <h2 className="font-semibold mb-3">Recent Chats</h2>

          <div className="space-y-2 text-sm">
            <p className="bg-cyan-300 px-3 py-2 rounded-full">
              "I'm feeling mild fever since last night."
            </p>
            <p className="bg-cyan-300 px-3 py-2 rounded-full">
              "Can you suggest a diet for diabetes control?"
            </p>
            <p className="bg-cyan-300 px-3 py-2 rounded-full">
              "I have a headache and low energy today."
            </p>
          </div>
        </div>

        {/* Hospitals */}
        <div className="flex-1 space-y-4">

          <div className="bg-gray-200 p-4 rounded-xl flex gap-4">
            <img
              src="/hospital1.jpg"
              className="w-32 h-24 object-cover rounded"
            />
            <div>
              <h3 className="font-bold">Narayana Hospital</h3>
              <p>Madhyamgram, Kolkata</p>
              <p>OPD: 10 AM - 12 PM</p>
            </div>
          </div>

          <div className="bg-gray-200 p-4 rounded-xl flex gap-4">
            <img
              src="/hospital2.jpg"
              className="w-32 h-24 object-cover rounded"
            />
            <div>
              <h3 className="font-bold">
                Medica Superspeciality Hospital
              </h3>
              <p>Mukundapur, Kolkata</p>
              <p>OPD: 9 AM - 7 PM</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}