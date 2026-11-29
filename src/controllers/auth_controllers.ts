import { Request , Response } from "express";
import { auth_register } from "../schemas/auth_schemas";
import j from 'joi'

export const register_user = async (req : Request , res : Response) => {
   const schema = await auth_register.validateAsync(req.body)
}

