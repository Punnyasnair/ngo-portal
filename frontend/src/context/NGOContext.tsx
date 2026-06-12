import { createContext, useContext, useEffect, useState } from "react";

const NGOContext = createContext<any>(null);

export const NGOProvider = ({ children }: any) => {
  const [volunteers, setVolunteers] = useState([]);
  const [events, setEvents] = useState([]);
  const [dashboard, setDashboard] = useState({
    totalVolunteers: 0,
    totalEvents: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/volunteers")
      .then((res) => res.json())
      .then((data) => setVolunteers(data));

    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));

    fetch("http://localhost:5000/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data));
  }, []);

  return (
    <NGOContext.Provider
      value={{
        volunteers,
        events,
        dashboard,
      }}
    >
      {children}
    </NGOContext.Provider>
  );
};

export const useNGO = () => useContext(NGOContext);