import { Container } from "@mui/material";

import NotificationCard from "../components/NotificationCard";

import notifications from "../data/notifications";

function PriorityNotifications() {

  const priorityNotifications =
    notifications.filter(
      (item) =>
        item.type === "Placement"
    );

  return (

    <Container sx={{ marginTop: 4 }}>

      {
        priorityNotifications.map((item) => (

          <NotificationCard
            key={item.id}
            item={item}
          />

        ))
      }

    </Container>

  );
}

export default PriorityNotifications;