import express from "express";
import cors from "cors";
import complaintsRoutes from "./routes/complaints.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/complaints", complaintsRoutes);

app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
