import { useState, useEffect } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  // Store the current date/time in state
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update the state every 1000 milliseconds (1 second)
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup function to clear the interval if the component unmounts
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1>Local Time</h1>
      {/* The format string "EEEE, MMMM do yyyy, h:mm:ss a" will output:
        e.g., "Monday, July 6th 2026, 4:30:14 PM" 
      */}
      <p className="clock-display">
        {format(currentTime, "EEEE, MMMM do yyyy, h:mm:ss a")}
      </p>
    </div>
  );
}

export default App;
