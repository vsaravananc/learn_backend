import 'dotenv/config'
import jwt from 'jsonwebtoken'
import fs from 'node:fs'


if (!process.env.PRIVATE_KEY || !process.env.PUBLIC_KEY) {
    throw Error("Missing PRIVATE_KEY Or PUBLIC_KEY in .env file")
}

const PRIVATE_KEY = fs.readFileSync(process.env.PRIVATE_KEY)
const PUBLIC_KEY = fs.readFileSync(process.env.PUBLIC_KEY)

export const create_tokens = (payload: string | object | Buffer<ArrayBufferLike>) => {
    const refresh_token: string = jwt.sign(payload, PRIVATE_KEY, { algorithm: 'PS256', expiresIn: '7d' })
    const access_token: string = jwt.sign(payload, PRIVATE_KEY, { algorithm: 'PS256', expiresIn: '15m' })
    return { refresh_token, access_token }
}

export const decod_token = (token: string) => {
    try {
        const decoded = jwt.verify(token, PUBLIC_KEY, {
            algorithms: ['PS256']
        });
        if(!decoded || typeof decoded !== 'object'){
            return null
        }
        return decoded;
    } catch (error) {
        return null;
    }
}
