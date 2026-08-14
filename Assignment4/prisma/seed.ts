import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";
import { RequestStatus, Userrole } from "../generated/prisma/enums";

async function main() {
  const password = await bcrypt.hash("password123", 10);

  const [landlord1, landlord2, tenant1, tenant2, admin] = await Promise.all([
    prisma.users.create({
      data: {
        name: "Spider Man",
        email: "spider.man@gmail.com",
        password,
        role: Userrole.Landlord,
      },
    }),
    prisma.users.create({
      data: {
        name: "Super Man",
        email: "super.man@gmail.com",
        password,
        role: Userrole.Landlord,
      },
    }),
    prisma.users.create({
      data: {
        name: "Bat Man",
        email: "bat.man@gmail.com",
        password,
        role: Userrole.Ternant,
      },
    }),
    prisma.users.create({
      data: {
        name: "Iron Man",
        email: "iron.man@gmail.com",
        password,
        role: Userrole.Ternant,
      },
    }),
    prisma.users.create({
      data: {
        name: "Admin User",
        email: "admin@example.com",
        password,
        role: Userrole.Admin,
      },
    }),
  ]);
  console.log("Created 5 users");

  const categoriesToCreate = [
    { name: "Apartment", description: "Multi-unit residential building" },
    { name: "House", description: "Standalone residential house" },
    { name: "Studio", description: "Compact single-room living space" },
    { name: "Office", description: "Commercial office space" },
  ];
  
  const categories = [];
  for (const c of categoriesToCreate) {
    const category = await prisma.category.create({ data: c });
    categories.push(category);
  }
  console.log(`Created ${categories.length} categories`);

  const propertiesToCreate = [
    {
      title: "Cozy 2-Bed Apartment",
      location: "Gulshan, Dhaka",
      price: 25000,
      isAvailable: true,
      landlordId: landlord1.id,
      categoryId: categories[0].id,
    },
    {
      title: "Modern Family House",
      location: "Banani, Dhaka",
      price: 45000,
      isAvailable: true,
      landlordId: landlord2.id,
      categoryId: categories[1].id,
    },
    {
      title: "Downtown Studio",
      location: "Dhanmondi, Dhaka",
      price: 15000,
      isAvailable: false,
      landlordId: landlord1.id,
      categoryId: categories[2].id,
    },
    {
      title: "Executive Office Suite",
      location: "Mirpur, Dhaka",
      price: 60000,
      isAvailable: true,
      landlordId: landlord2.id,
      categoryId: categories[3].id,
    },
    {
      title: "Riverside Apartment",
      location: "Uttara, Dhaka",
      price: 30000,
      isAvailable: true,
      landlordId: landlord1.id,
      categoryId: categories[0].id,
    },
  ];
  const properties = [];
  for (const p of propertiesToCreate) {
    const property = await prisma.property.create({ data: p });
    properties.push(property);
  }
  console.log(`Created ${properties.length} properties`);

  const rentalRequestsToCreate = [
    {
      property: properties[0],
      tenantId: tenant1.id,
      movedate: new Date("2026-09-01"),
      status: RequestStatus.Approved,
      withPayment: true,
      withReview: true,
    },
    {
      property: properties[1],
      tenantId: tenant2.id,
      movedate: new Date("2026-09-15"),
      status: RequestStatus.Pending,
      withPayment: false,
      withReview: false,
    },
    {
      property: properties[3],
      tenantId: tenant1.id,
      movedate: new Date("2026-08-20"),
      status: RequestStatus.Rejected,
      withPayment: false,
      withReview: false,
    },
    {
      property: properties[4],
      tenantId: tenant2.id,
      movedate: new Date("2026-08-25"),
      status: RequestStatus.Approved,
      withPayment: true,
      withReview: false,
    },
  ];

  for (const r of rentalRequestsToCreate) {
    const rentalRequest = await prisma.rentalRequest.create({
      data: {
        propertyId: r.property.id,
        terrantId: r.tenantId,
        movedate: r.movedate,
        status: r.status,
      },
    });

    if (r.withPayment) {
      await prisma.payment.create({
        data: {
          rentalRequestId: rentalRequest.id,
          amount: r.property.price,
          provider: "bKash",
          status: "COMPLETED",
          transactionId: randomUUID(),
        },
      });
    }

    if (r.withReview) {
      await prisma.review.create({
        data: {
          rentalRequestId: rentalRequest.id,
          terrantId: r.tenantId,
          propertyId: r.property.id,
          rating: 5,
          comment: "Great property, responsive landlord!",
        },
      });
    }
  }
  console.log(`Created ${rentalRequestsToCreate.length} rental requests`);

  
}

main().then(() => {
  process.exit(0);
});