declare module '#auth-utils' {
    interface User {
        id: number,
        name: string,
        email: string,
        email_verified_at?: string,
        created_at?: string,
        updated_at?: string,
        token?: string,
        roles?: {
            id: number,
            name: string
        }[]
    }
}

export { User };