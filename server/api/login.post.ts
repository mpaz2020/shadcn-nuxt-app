// server/api/login.post.ts
import { PrismaClient } from "@prisma/client";
import { verify } from "@node-rs/argon2";
const client = new PrismaClient();

export default eventHandler(async (event) => {
  const formData = await readBody(event);
  const username = formData?.username

  if (
    typeof username !== "string" ||
    username.length < 3 ||
    username.length > 31
  ) {
    throw createError({
      message: "Invalid username",
      statusCode: 400
    });
  }
  const password = formData?.password
  if (typeof password !== "string") {
    throw createError({
      message: "Invalid password",
      statusCode: 400
    });
  }

  const existingUser = await client.user.findFirst({
    where: {
      email: username
    }
  })


  if (!existingUser) {
    throw createError({
      message: "Incorrect username or password",
      statusCode: 400
    });
  }
  const validPassword = await verify(existingUser.password, password, {
    memoryCost: 19456,
    timeCost: 2,
    outputLen: 32,
    parallelism: 1
  });
  if (!validPassword) {
    throw createError({
      message: "Incorrect username or password",
      statusCode: 400
    });
  }

  const session = await lucia.createSession(existingUser.id, {});
  appendHeader(event, "Set-Cookie", lucia.createSessionCookie(session.id).serialize());
});