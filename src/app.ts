
import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import recipeRoutes from "./routes/recipe.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import contactRoutes from "./routes/contact.routes.js";

const app = express();

const allowedOrigins = [
    "http://localhost:3000",
    "https://healthy-receipe.vercel.app",
    "https://healthy-receipe.com",
    "https://www.healthy-receipe.com",
    process.env.FRONTEND_URL,
].filter((origin): origin is string => Boolean(origin));

// CORS Configuration
app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests without an Origin header (Postman/server requests)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error(`CORS blocked for origin: ${origin}`));
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        optionsSuccessStatus: 204,
    })
);

// Middleware
app.use(express.json());

// Routes
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/contact", contactRoutes);

export default app;
