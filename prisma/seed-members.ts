import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { Gender, PaymentType, Role, Plan, Status } from "@prisma/client";

async function main() {
    const hashedPassword = await bcrypt.hash("member123", 10);

    const dummyMembers = Array.from({ length: 10 }).map((_, i) => ({
        id: crypto.randomUUID(),
        name: `Member ${i + 1}`,
        address: `123 Street No ${i + 1}, City`,
        postcode: `1000${i}`,
        phone: `99999999${i}${i}`, // unique
        password: hashedPassword,
        dateOfBirth: new Date(`199${i % 9}-01-01`),
        email: `member${i + 1}@example.com`,
        age: 20 + i,
        gender: i % 2 === 0 ? Gender.MALE : Gender.FEMALE,
        weight: 60 + i,
        height: 165 + i,
        disability: false,
        membershipNumber: `MEMB00${i + 1}`,
        paymentType: PaymentType.CASH,
        shift: i % 2 === 0 ? "Morning" : "Evening",
        inductionDate: new Date(),
        role: Role.MEMBER,
    }));

    for (const [i, member] of dummyMembers.entries()) {
        const created = await prisma.member.create({
            data: {
                ...member,
                emergencyContact: {
                    create: {
                        name: `Emergency ${member.name}`,
                        phone: `88888888${i}${i}`,
                        relationship: "Sibling",
                    },
                },
                subscription: {
                    create: {
                        plan: Plan.BASIC,
                        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
                        status: Status.ACTIVE,
                    },
                },
            },
        });

        console.log(`✅ Created member: ${created.name}`);
    }
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
