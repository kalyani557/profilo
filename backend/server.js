const express = require("express");
const path = require("path");

const app = express();

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Company API
app.get("/api/company", (req, res) => {
  res.json({
    about:
      "Profilo Technologies is a software development company delivering reliable, scalable, and secure web solutions to help businesses grow digitally.",
    services: [
      "Web Application Development",
      "Backend API Development",
      "Frontend UI Development",
      "System Integration",
      "Maintenance & Support"
    ],
    techStack: [
      "HTML, CSS, JavaScript",
      "Node.js & Express",
      "Git & GitHub",
      "REST APIs"
    ],
    email: "contact@profilotech.com",
    location: "India"
  });
});

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
