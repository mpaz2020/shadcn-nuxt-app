import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function getAll() {
    const roles = await prisma.role.findMany()
    return roles
}

export async function getById(event: any) {
    const request = getRouterParams(event);
    if (!request.id) {
        throw createError({
            statusCode: 400,
            name: "Invalid role",
        })
    }
    const role = await prisma.role.findUnique({
        where: {
            id: +request.id
        },
    })
    return role
}

export async function create(event: any) {
    try {
        const body = await readBody(event)
        const role = await prisma.role.create({
            data: {
                ...body
            }
        })
        return role
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on create role",
        })
    }
}



export async function update(event: any) {
    try {
        const request = getRouterParams(event);
        if (!request.id) {
            throw createError({
                statusCode: 400,
                name: "Invalid role",
            });
        }
        const body = await readBody(event)
        const role = await prisma.role.update({
            where: {
                id: +request.id
            },
            data: {
                ...body
            }
        })
        return role
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on update role",
        })
    }
}

export async function destroy(event: any) {
    try {
        const request = getRouterParams(event);
        if (!request.id) {
            throw createError({
                statusCode: 400,
                name: "Invalid role",
            });
        }
        const role = await prisma.role.delete({
            where: {
                id: +request.id
            }
        })
        return role
    } catch (error) {
        throw createError({
            statusCode: 500,
            name: "Error on delete role",
        })
    }
}