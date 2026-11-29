import j from 'joi'

export const auth_register = j.object({
    first_name : j.string().min(2),
    last_name : j.string(),
    email : j.string().email().required(),
    phone_number : j.string().min(13).required()
}).required().label("register").messages({
    "string.empty": "{#label} cannot be empty",
    "any.required": "{#label} is required",
    "string.min": "{#label} must have at least {#limit} characters",
})
