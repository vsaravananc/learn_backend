declare global {
    namespace Express {
        interface Request {
            user?: {
                user_id: number,
                email: string,
                phone_number: string,
            }
        }
    }
}

export {}