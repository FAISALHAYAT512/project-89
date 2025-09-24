export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-indigo-600">🌐 Global Tech Conference 2025</h1>
        <p className="mt-3 text-lg text-gray-700">
          Join tech leaders, innovators, and enthusiasts from around the world. 
          Attend workshops, keynote sessions, and network with experts.
        </p>
        <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
          Register Now
        </button>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-500">Keynote Speakers</h3>
          <p className="mt-2 text-gray-600">Meet the world's leading tech experts and visionaries.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-500">Workshops & Panels</h3>
          <p className="mt-2 text-gray-600">Participate in interactive sessions and learn new skills.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-500">Networking Opportunities</h3>
          <p className="mt-2 text-gray-600">Connect with peers, investors, and companies globally.</p>
        </div>
      </section>
    </div>
  );
}
