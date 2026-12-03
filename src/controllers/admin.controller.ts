
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Admin Dashboard
export const getAdminDashboard = (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Admin Dashboard!",
        data: {
            userId: req.user?.userId,
            role: req.user?.role,
        },
    });
};

// Get All Contact Messages
export const getContactMessages = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const contacts = await prisma.contact.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        res.status(200).json({
            success: true,
            message: "Contact messages fetched successfully.",
            data: contacts,
        });
    } catch (error) {
        console.error("Fetch contact messages error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch contact messages.",
        });
    }
};

// Mark Contact Message as Read
export const markContactAsRead = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = req.params.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid contact message ID.",
            });
            return;
        }

        const contact = await prisma.contact.findUnique({
            where: { id },
        });

        if (!contact) {
            res.status(404).json({
                success: false,
                message: "Contact message not found.",
            });
            return;
        }

        const updatedContact = await prisma.contact.update({
            where: { id },
            data: { isRead: true },
        });

        res.status(200).json({
            success: true,
            message: "Contact message marked as read.",
            data: updatedContact,
        });
    } catch (error) {
        console.error("Mark contact as read error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update contact message.",
        });
    }
};

// Delete Contact Message
export const deleteContactMessage = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = req.params.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid contact message ID.",
            });
            return;
        }

        const contact = await prisma.contact.findUnique({
            where: { id },
        });

        if (!contact) {
            res.status(404).json({
                success: false,
                message: "Contact message not found.",
            });
            return;
        }

        await prisma.contact.delete({
            where: { id },
        });

        res.status(200).json({
            success: true,
            message: "Contact message deleted successfully.",
        });
    } catch (error) {
        console.error("Delete contact message error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to delete contact message.",
        });
    }
};
