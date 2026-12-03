
import prisma from "../config/prisma.js";

type CreateContactInput = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

export const createContact = async (data: CreateContactInput) => {
    return prisma.contact.create({
        data: {
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
        },
    });
};
