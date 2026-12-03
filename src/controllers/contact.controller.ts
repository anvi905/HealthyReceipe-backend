
import type { Request, Response } from "express";
import { createContact } from "../services/contact.service.js";

export const submitContact = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            res.status(400).json({
                success: false,
                message: "All fields are required.",
            });
            return;
        }

        const contact = await createContact({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim(),
        });

        res.status(201).json({
            success: true,
            message: "Your message has been sent successfully!",
            data: contact,
        });
    } catch (error) {
        console.error("Contact submission error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to send your message. Please try again later.",
        });
    }
};
