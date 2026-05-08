import {
  Card,
  Typography,
  Chip,
  Box,
  Avatar
} from "@mui/material";

import WorkIcon
from "@mui/icons-material/Work";

import EmojiEventsIcon
from "@mui/icons-material/EmojiEvents";

import EventIcon
from "@mui/icons-material/Event";

function NotificationCard({ item }) {

  const getIcon = () => {

    if (item.type === "Placement") {
      return <WorkIcon />;
    }

    if (item.type === "Result") {
      return <EmojiEventsIcon />;
    }

    return <EventIcon />;
  };

  const getColor = () => {

    if (item.type === "Placement") {
      return "#3b82f6";
    }

    if (item.type === "Result") {
      return "#22c55e";
    }

    return "#f59e0b";
  };

  return (

    <Card
      sx={{
        p: 3,
        borderRadius: 5,
        background:
          "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        color: "white",
        border:
          "1px solid rgba(255,255,255,0.1)",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)"
        }
      }}
    >

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >

        <Box
          display="flex"
          alignItems="center"
          gap={2}
        >

          <Avatar
            sx={{
              bgcolor: getColor()
            }}
          >
            {getIcon()}
          </Avatar>

          <Box>

            <Typography
              variant="h6"
              fontWeight="bold"
            >
              {item.message}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                opacity: 0.7
              }}
            >
              {new Date(
                item.timestamp
              ).toLocaleString()}
            </Typography>

          </Box>

        </Box>

        <Chip
          label={item.type}
          sx={{
            bgcolor: getColor(),
            color: "white",
            fontWeight: "bold"
          }}
        />

      </Box>

      <Typography
        sx={{
          mt: 2,
          color:
            item.viewed
              ? "#94a3b8"
              : "#f87171",
          fontWeight: "bold"
        }}
      >
        {item.viewed
          ? "Viewed"
          : "New Notification"}
      </Typography>

    </Card>
  );
}

export default NotificationCard;