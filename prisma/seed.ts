import { PrismaClient } from '@prisma/client'
import { hash } from "@node-rs/argon2";
const prisma = new PrismaClient()
async function main() {
    const admin = await prisma.role.upsert({
        where: { name: 'ADMINISTRADOR' },
        update: {},
        create: {
            name: 'ADMINISTRADOR',
        },
    })

    await prisma.role.upsert({
        where: { name: 'USUARIO' },
        update: {},
        create: {
            name: 'USUARIO',
        },
    })

    const passwordHash = await hash('12345678', {
        memoryCost: 19456,
        timeCost: 2,
        outputLen: 32,
        parallelism: 1
    });

    const user = await prisma.user.upsert({
        where: { email: 'medardo.paz@tgiperu.com' },
        update: {},
        create: {
            email: 'medardo.paz@tgiperu.com',
            name: 'MEDARDO',
            password: passwordHash,
            roleId: admin.id,
        },
    })
    console.log({ user })
}
main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })