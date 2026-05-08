import {
  Card,
  CardContent,
  Typography,
  Chip
} from "@mui/material";

function NotificationCard({ item }) {

  return (

    <Card
      sx={{
        marginBottom: 2,
        backgroundColor:
          item.viewed ? "#f5f5f5" : "#ffffff"
      }}
    >

      <CardContent>

        <Chip
          label={item.type}
          color={
            item.type === "Placement"
              ? "primary"
              : item.type === "Result"
              ? "success"
              : "warning"
          }
        />

        <Typography
          variant="h6"
          sx={{ marginTop: 1 }}
        >
          {item.message}
        </Typography>

        <Typography variant="body2">
          {new Date(item.timestamp).toLocaleString()}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: item.viewed
              ? "gray"
              : "red"
          }}
        >
          {item.viewed ? "Viewed" : "New"}
        </Typography>

      </CardContent>

    </Card>

  );
}

export default NotificationCard;
