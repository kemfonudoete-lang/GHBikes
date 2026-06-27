import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    app: "GHBikes API",
    version: "0.1.0",
    message: "Welcome to GHBikes Backend 🚀"
  });
});

export default app;
	
