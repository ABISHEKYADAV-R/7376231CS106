# Notification System Design

## Overview

The Campus Notifications system fetches notifications from an external API and displays the top important notifications to users.

---

# Architecture

Frontend → External Notification API

The frontend directly consumes the API and processes notification data.

---

# Technologies Used

- React.js
- Axios
- JavaScript

---

# Priority Logic

Notifications are sorted based on:

1. Placement
2. Result
3. Event

If notifications belong to the same category, the latest notification is displayed first.

---

# Processing Flow

1. Fetch notifications from API
2. Store notifications in React state
3. Sort notifications by priority and timestamp
4. Select top 10 notifications
5. Display notifications in UI

---

# Auto Refresh

Notifications automatically refresh every 30 seconds.

---

# Future Improvements

- WebSocket integration
- Database storage
- Redis caching
- Authentication
- Read/unread tracking
- Search and filtering

---

# Conclusion

The system is lightweight, scalable, and efficiently prioritizes important student notifications.