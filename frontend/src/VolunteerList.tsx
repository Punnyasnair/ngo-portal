import { useEffect, useState } from "react";

function VolunteerList() {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/volunteers")
      .then((res) => res.json())
      .then((data) => setVolunteers(data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Volunteer List
      </h1>

      {volunteers.map((volunteer: any) => (
        <div
          key={volunteer.id}
          className="border p-4 mb-3 rounded shadow"
        >
          <h2 className="font-bold">{volunteer.name}</h2>

          <p>Email: {volunteer.email}</p>
          <p>Mobile: {volunteer.mobile}</p>
          <p>City: {volunteer.city}</p>
          <p>Skills: {volunteer.skills}</p>
        </div>
      ))}
    </div>
  );
}

export default VolunteerList;