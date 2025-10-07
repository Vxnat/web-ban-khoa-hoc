// Import built-in modules
import http from "http";

// Import third-party modules
import express from "express";
import cors from "cors";
import morgan from "morgan";
import "dotenv/config";

// Import local modules
import route from "./routes/index.js";

// Exception handler
import errorHandler from "./exception/errorHandler.js";

//Assocation Models
import "./models/association.js";

// Global JSON override
import "./config/sequelizeGlobalJsonOverride.js";

import { startCleanupPaymentsJob } from "./jobs/cleanup_payments.job.js";

// Initialize Express app
const app = express();

// Create HTTP server and integrate Socket.IO
const server = http.createServer(app);

// ConnectDB
import { connectDB } from "./config/db.js";
connectDB();

// Middleware
app.use(express.json());
const allowedOrigins = [
  "http://localhost:3000",
  "https://cba8e2cd72ba.ngrok-free.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Cho phép request không có origin (như từ curl, mobile app, etc.)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(morgan("dev"));

route(app);

startCleanupPaymentsJob(); // khởi động job khi app bắt đầu
app.get("/", (req, res) => res.send("Siuuuuu!"));

// Exception handler : Xử lý lỗi tập trung
app.use(errorHandler);

const PORT = process.env.PORT || 3333;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
