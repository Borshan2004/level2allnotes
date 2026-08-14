import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
//   const user = await prisma.user.create({
//     data: {
//       name: "Alice2",
//       email: "alice@prisma2.io",
//       posts: {
//         create: {
//           title: "Hello World",
//           content: "This is my first post!",
//           published: true,
//         },
//       },
//     },
//     include: {
//       posts: true,
//     },
//   });

  const newpost = await prisma.post.create({
    data:{
        authorId: 2,
        title: "Hello World",
        content: "This is my second post!",
        published: true,
    }
  });
 

  
  console.log("Created user:", newpost);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });