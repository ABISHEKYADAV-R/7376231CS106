import { Container } from "@mui/material";

import NotificationCard from "../components/NotificationCard";

import notifications from "../data/notifications";

function AllNotifications() {

  return (

    <Container sx={{ marginTop: 4 }}>

      {
        notifications.map((item) => (

          <NotificationCard
            key={item.id}
            item={item}
          />

        ))
      }

    </Container>

  );
}

export default AllNotifications;