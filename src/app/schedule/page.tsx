export default function SchedulePage() {
  const schedule = [
    { time: "09:00 AM", event: "Opening Ceremony" },
    { time: "10:00 AM", event: "Keynote: Future of AI" },
    { time: "11:30 AM", event: "Panel: Cloud & Cybersecurity" },
    { time: "01:00 PM", event: "Lunch & Networking" },
    { time: "02:00 PM", event: "Workshop: Web3 & Blockchain" },
    { time: "04:00 PM", event: "Closing Remarks" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">🗓️ Conference Schedule</h1>
      <div className="grid gap-4">
        {schedule.map((item, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-2xl flex justify-between items-center hover:shadow-xl transition">
            <span className="font-semibold text-gray-700">{item.time}</span>
            <span className="text-gray-600">{item.event}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
