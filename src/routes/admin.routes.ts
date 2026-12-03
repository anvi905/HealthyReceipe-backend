
import { Router } from "express";

import {
    getAdminDashboard,
    getContactMessages,
    markContactAsRead,
    deleteContactMessage,
} from "../controllers/admin.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = Router();

// Admin Authentication
router.use(authenticateUser, authorizeRoles("ADMIN"));

// Admin Dashboard
router.get("/dashboard", getAdminDashboard);

// Contact Messages
router.get("/contacts", getContactMessages);
router.patch("/contacts/:id/read", markContactAsRead);
router.delete("/contacts/:id", deleteContactMessage);

export default router;
