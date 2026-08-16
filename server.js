// Server Code

import express from "express" // middleware 
import cors from "cors" // helps with cross origin resource sharing
import reviews from "./api/reviews.route.js" // our api

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/reviews", reviews);

app.use("/{*any}", (req, res) => 
  res.status(404).json({error: "not found"}));

export default app;