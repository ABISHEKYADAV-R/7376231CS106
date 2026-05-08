import {
  Container,
  Grid,
  Typography,
  Box
} from "@mui/material";

import NotificationCard
from "../components/NotificationCard";

import notifications
from "../data/notifications";

function AllNotifications() {

  return (

    <Container sx={{ py: 5 }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        color="white"
        mb={4}
      >
        All Notifications
      </Typography>

      <Grid container spacing={3}>

        {
          notifications.map((item) => (

            <Grid
              item
              xs={12}
              md={6}
              lg={4}
              key={item.id}
            >

              <NotificationCard
                item={item}
              />

            </Grid>

          ))
        }

      </Grid>

    </Container>

  );
}

export default AllNotifications;