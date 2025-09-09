import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import callbackRouter from "./src/routes/callback.auth.js";
// import profileRouter from "./src/routes/profile.auth.js";
import {
  authRouter,
  callbackRouter,
  profileRouter,
} from "./src/routes/auth.route.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let kite = null;

app.use(`/api/v1/auth`, authRouter);
app.use(`/api/v1/auth`, callbackRouter);
app.use(`/api/v1/auth`, profileRouter);

// Step 3: Example endpoint to verify connection
app.get("/profile", async (req, res) => {
  if (!kite) return res.status(400).json({ error: "Kite not initialized" });
  try {
    const profile = await kite.getProfile();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Backend running at http://localhost:${PORT}`)
);
