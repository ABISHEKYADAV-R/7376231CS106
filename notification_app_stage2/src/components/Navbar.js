import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Badge
} from "@mui/material";

import NotificationsIcon
from "@mui/icons-material/Notifications";

import { Link } from "react-router-dom";

function Navbar() {

  return (

    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "rgba(15,23,42,0.7)",
        backdropFilter: "blur(12px)"
      }}
    >

      <Toolbar>

        <Box
          display="flex"
          alignItems="center"
          gap={2}
          sx={{ flexGrow: 1 }}
        >

          <Badge
            badgeContent={4}
            color="error"
          >

            <NotificationsIcon />

          </Badge>

          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Campus Notifications
          </Typography>

        </Box>

        <Button
          component={Link}
          to="/"
          color="inherit"
        >
          Dashboard
        </Button>

        <Button
          component={Link}
          to="/priority"
          color="inherit"
        >
          Priority
        </Button>

      </Toolbar>

    </AppBar>

  );
}

export default Navbar;