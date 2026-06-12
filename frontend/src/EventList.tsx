import { useEffect, useState } from "react";

function EventList() {
  const [events, setEvents] = useState<any[]>([]);

  const fetchEvents = () => {
    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const deleteEvent = async (id: number) => {
    await fetch(`http://localhost:5000/events/${id}`, {
      method: "DELETE",
    });

    alert("Event Deleted Successfully");
    fetchEvents();
  };

  const updateEvent = async (id: number) => {
    const newName = prompt("Enter New Event Name");

    if (!newName) return;

    await fetch(`http://localhost:5000/events/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newName,
        description: "Updated Description",
        date: "2026-06-30",
        location: "Updated Location",
        requiredVolunteers: 50,
      }),
    });

    alert("Event Updated Successfully");
    fetchEvents();
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-5">
      <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">
        Event List
      </h1>

      {events.map((event) => (
        <div
          key={event.id}
          className="border rounded-lg shadow-md p-4 mb-4"
        >
          <h2 className="text-xl font-bold">{event.name}</h2>

          <p>{event.description}</p>
          <p>{event.date}</p>
          <p>{event.location}</p>
          <p>{event.requiredVolunteers}</p>

          <div className="mt-3 flex gap-2">
            <button
              onClick={() => updateEvent(event.id)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteEvent(event.id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventList;