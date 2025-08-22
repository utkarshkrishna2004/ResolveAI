import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { serve } from "inngest/express";

import userRoutes from "./routes/user.js";
import ticketRoutes from "./routes/ticket.js";
import { inngest } from "./inngest/client.js";
import { onUserSignUp } from "./inngest/functions/on-signup.js";
import { onTicketCreated } from "./inngest/functions/on-ticket-create.js";

const PORT = process.env.PORT || 3000;
const app = express();

// acts as a middleware to allow cross-origin requests
app.use(cors());

// so that we can use the JSON data
app.use(express.json());

app.use("/api/auth", userRoutes);
app.use("/api/tickets", ticketRoutes);

app.use(
    "/api/inngest",
    serve({
        client: inngest,
        functions: [onUserSignUp, onTicketCreated],
    })
);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected successfully");

        app.listen(PORT, () =>
            console.log("🚀 Server is running on http://localhost:3000")
        );
    })
    .catch((err) => console.error("❌ MongoDB connection error:", err));
