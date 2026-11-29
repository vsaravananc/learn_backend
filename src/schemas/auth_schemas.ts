import j from 'joi'

export const auth_register = j.object({
    first_name : j.string().min(2),
    last_name : j.string().allow('').optional(),
    email : j.string().email().required(),
    phone_number : j.string().pattern(/^[6-9]\d{9}/).required().label('phone number'),
    password : j.string().min(8).required()
}).required().label("register").messages({
    "string.empty": "{#label} cannot be empty",
    "any.required": "{#label} is required",
    "string.min": "{#label} must have at least {#limit} characters",
    "string.pattern.base":"{#label} must be a valid Indian mobile number"
})

export const auth_login = j.object({
    email: j.string().email().required().label('email'),
    password: j.string().min(8).required()
}).required().label("login").messages({
    "string.empty": "{#label} cannot be empty",
    "any.required": "{#label} is required",
    "string.min": "{#label} must have at least {#limit} characters"
})

