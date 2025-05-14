import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

async function main() {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = await prisma.admin.upsert({
        where: { phone: "8581085293" },
        update: {},
        create: {
            name: "Super Admin",
            phone: "8581085293",
            password: hashedPassword,
            role: "ADMIN",
        },
    });

    console.log("Admin created:", admin);
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
