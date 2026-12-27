import {z} from "zod"
export const contactSchema = z.object({
    username:z.
    string({required_error: "Name is required"})
    .min(2, "username must be atleast 2 characters long.")
    .max(100, "username must be maximum 100 characters long."),
    email:z
    .string({required_error: "email is required"})
    .email("Invalid email address")
    .min(2, "email must be atleast 2 characters long.")
    .max(100, "email must be maximum 100 characters long."),
    message:z
    .string({required_error: "message is required"})
    .min(2, "message must be atleast 2 characters long.")
  
 
  })