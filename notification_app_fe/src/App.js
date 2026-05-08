import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [notifications, setNotifications] = useState([]);

  // Priority Order
  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1
  };

  // Fetch Notifications
  const fetchNotifications = async () => {

    try {

      const response = await axios.get(
        "https://corsproxy.io/?http://4.224.186.213/evaluation-service/notifications"
      );

      let data = response.data.notifications;

      // Sort by Priority and Timestamp
      data.sort((a, b) => {

        // Priority Compare
        if (priorityMap[b.Type] !== priorityMap[a.Type]) {
          return priorityMap[b.Type] - priorityMap[a.Type];
        }

        // Latest First
        return new Date(b.Timestamp) - new Date(a.Timestamp);

      });

      // Top 10 Notifications
      const topNotifications = data.slice(0, 10);

      setNotifications(topNotifications);

    } catch (error) {

      console.log("Error Fetching Notifications");

    }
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

      <h1 style={styles.heading}>
        Campus Notifications
      </h1>

      {
        notifications.map((item) => (

          <div key={item.ID} style={styles.card}>

            <div style={styles.topSection}>

              <h3 style={styles.type}>
                {item.Type}
              </h3>

              <span style={styles.time}>
                {new Date(item.Timestamp).toLocaleString()}
              </span>

            </div>

            <p style={styles.message}>
              {item.Message}
            </p>

          </div>

        ))
      }

    </div>

  );
}

const styles = {

  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "30px",
    fontFamily: "Arial"
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333"
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
  },

  topSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  type: {
    color: "#1976d2"
  },

  time: {
    fontSize: "12px",
    color: "gray"
  },

  message: {
    marginTop: "10px",
    fontSize: "16px"
  }

};

export default App;