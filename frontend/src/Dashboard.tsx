import { useNGO } from "./context/NGOContext";

function Dashboard() {
  const { dashboard } = useNGO();

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-6 rounded shadow text-center">
          <h2 className="text-xl font-bold">
            Total Volunteers
          </h2>
          <p className="text-3xl text-blue-600">
            {dashboard.totalVolunteers}
          </p>
        </div>

        <div className="border p-6 rounded shadow text-center">
          <h2 className="text-xl font-bold">
            Total Events
          </h2>
          <p className="text-3xl text-green-600">
            {dashboard.totalEvents}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;