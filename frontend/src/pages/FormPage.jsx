import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  RadioGroup,
  FormControlLabel,
  Radio,
  MenuItem
} from "@mui/material";
import { jsPDF } from "jspdf";

const FormPage = () => {

  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const generatePDF = () => {

    const doc = new jsPDF();

    const img = new Image();
    img.src = "/logo.png";

    img.onload = () => {

      // Logo
      doc.addImage(img, "PNG", 10, 10, 25, 25);

      // Header
      doc.setFontSize(20);
      doc.text("User Form Report", 50, 18);

      doc.setFontSize(12);
      doc.text("MERN Stack Form Submission", 50, 26);

      // Divider
      doc.line(10, 40, 200, 40);

      // Form Details
      doc.setFontSize(14);

      doc.text(`Name: ${form.name}`, 20, 60);
      doc.text(`Gender: ${form.gender}`, 20, 75);
      doc.text(`Date of Birth: ${form.dob}`, 20, 90);
      doc.text(`Course: ${form.course}`, 20, 105);

      // Timestamp
      doc.setFontSize(12);
      doc.text(
        `Generated At: ${new Date().toLocaleString()}`,
        20,
        125
      );

      // Footer
      doc.line(10, 260, 200, 260);
      doc.text("Generated using MERN Stack Application", 60, 270);

      doc.save("form-details.pdf");
    };
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h4" gutterBottom>
          User Information Form
        </Typography>

        <Box>

          {/* Textbox */}
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            margin="normal"
            onChange={handleChange}
          />

          {/* Radio */}
          <Typography sx={{ marginTop: 2 }}>
            Gender
          </Typography>

          <RadioGroup
            name="gender"
            onChange={handleChange}
          >
            <FormControlLabel
              value="Male"
              control={<Radio />}
              label="Male"
            />

            <FormControlLabel
              value="Female"
              control={<Radio />}
              label="Female"
            />
          </RadioGroup>

          {/* Date */}
          <TextField
            type="date"
            name="dob"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />

          {/* Dropdown */}
          <TextField
            select
            label="Course"
            name="course"
            fullWidth
            margin="normal"
            onChange={handleChange}
          >
            <MenuItem value="CSE">
              Computer Science
            </MenuItem>

            <MenuItem value="ECE">
              Electronics
            </MenuItem>

            <MenuItem value="ME">
              Mechanical
            </MenuItem>
          </TextField>

          <Button
            variant="contained"
            fullWidth
            sx={{ marginTop: 3 }}
            onClick={generatePDF}
          >
            Generate PDF
          </Button>

        </Box>
      </Paper>
    </Container>
  );
};

export default FormPage;