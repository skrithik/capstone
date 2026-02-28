import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Button,
  Paper,
  Box
} from "@mui/material";
import { jsPDF } from "jspdf";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const generatePDF = () => {
    if (!user) return;

    const doc = new jsPDF();

    doc.text("User Profile", 20, 20);
    doc.text(`Name: ${user.name}`, 20, 30);
    doc.text(`Email: ${user.email}`, 20, 40);
    doc.text(
      `Generated At: ${new Date().toLocaleString()}`,
      20,
      50
    );

    doc.save("profile.pdf");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>

        <Typography>Name: {user.name}</Typography>
        <Typography>Email: {user.email}</Typography>

        <Box sx={{ marginTop: 3 }}>
          <Button
            variant="contained"
            sx={{ marginRight: 2 }}
            onClick={generatePDF}
          >
            Download Profile PDF
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Dashboard;