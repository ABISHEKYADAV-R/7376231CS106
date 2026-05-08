import React, { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);

  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const fetchNotifications = async () => {
    const data = [
      {
        ID: 1,
        Type: "Placement",
        Message: "Amazon Hiring Drive Tomorrow",
        Timestamp: "2026-05-08T10:30:00",
      },

      {
        ID: 2,
        Type: "Placement",
        Message: "TCS Ninja Interview Results Published",
        Timestamp: "2026-05-08T09:15:00",
      },

      {
        ID: 3,
        Type: "Result",
        Message: "Semester 6 Results Released",
        Timestamp: "2026-05-08T08:45:00",
      },

      {
        ID: 4,
        Type: "Event",
        Message: "24-Hour Hackathon Starts Friday",
        Timestamp: "2026-05-08T07:00:00",
      },

      {
        ID: 5,
        Type: "Placement",
        Message: "Infosys Off Campus Drive Open",
        Timestamp: "2026-05-08T06:30:00",
      },

      {
        ID: 6,
        Type: "Result",
        Message: "Internal Assessment Marks Uploaded",
        Timestamp: "2026-05-08T05:45:00",
      },

      {
        ID: 7,
        Type: "Event",
        Message: "AI Workshop Registration Open",
        Timestamp: "2026-05-08T04:30:00",
      },
    ];

    // Sorting Based on Priority and Timestamp
    data.sort((a, b) => {
      if (priorityMap[b.Type] !== priorityMap[a.Type]) {
        return priorityMap[b.Type] - priorityMap[a.Type];
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    // Top 10 Notifications
    const topNotifications = data.slice(0, 10);

    setNotifications(topNotifications);
  };

  useEffect(() => {
    fetchNotifications();

    // Auto Refresh Every 30 Seconds
    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Campus Notifications</h1>

      {notifications.map((item) => (
        <div key={item.ID} style={styles.card}>
          <div style={styles.topSection}>
            <h3 style={styles.type}>{item.Type}</h3>

            <span style={styles.time}>
              {new Date(item.Timestamp).toLocaleString()}
            </span>
          </div>

          <p style={styles.message}>{item.Message}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "30px",
    fontFamily: "Arial",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  },

  topSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  type: {
    color: "#1976d2",
  },

  time: {
    fontSize: "12px",
    color: "gray",
  },

  message: {
    marginTop: "10px",
    fontSize: "16px",
  },
};

export default App;
