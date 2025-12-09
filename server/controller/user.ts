import { PrismaClient } from "@prisma/client"
import { hash } from "@node-rs/argon2";

const prisma = new PrismaClient()

export async function getAll() {
    const users = await prisma.user.findMany({
        include: {
            role: true
        }
    })
    return users
}

export async function getById(event: any) {

    const request = getRouterParams(event);
    const id = +request?.id || +event.context?.user?.id

    if (!id) {
        throw createError({
            statusCode: 400,
            name: "Invalid User",
        })
    }
    const user = await prisma.user.findUnique({
        where: {
            id
        },
        include: {
            role: true
        }
    })
    return user
}

export async function create(event: any) {
    try {
        const body = await readBody(event)
        const passwordHash = await hash(body.password, {
            memoryCost: 19456,
            timeCost: 2,
            outputLen: 32,
            parallelism: 1
        });
        const user = await prisma.user.create({
            data: {
                ...body,
                password: passwordHash
            }
        })
        return user
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on create user",
        })
    }
}



export async function update(event: any) {
    try {
        const request = getRouterParams(event);
        if (!request.id) {
            throw createError({
                statusCode: 400,
                name: "Invalid User",
            });
        }
        const body = await readBody(event)
        const user = await prisma.user.update({
            where: {
                id: +request.id
            },
            data: {
                ...body
            }
        })
        return user
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on update user",
        })
    }
}

export async function destroy(event: any) {
    try {
        const request = getRouterParams(event);
        if (!request.id) {
            throw createError({
                statusCode: 400,
                name: "Invalid User",
            });
        }
        const user = await prisma.user.delete({
            where: {
                id: +request.id
            }
        })
        return user
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on delete user",
        })
    }
}