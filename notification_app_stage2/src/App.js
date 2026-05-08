import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import {
  Box,
  CssBaseline
} from "@mui/material";

import Navbar from "./components/Navbar";

import AllNotifications from "./pages/AllNotifications";
import PriorityNotifications from "./pages/PriorityNotifications";

function App() {

  return (

    <BrowserRouter>

      <CssBaseline />

      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0f172a, #1e293b)"
        }}
      >

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<AllNotifications />}
          />

          <Route
            path="/priority"
            element={<PriorityNotifications />}
          />

        </Routes>

      </Box>

    </BrowserRouter>

  );
}

export default App;