import {z} from "zod";

export const signupSchema=z.object({
    username:z.
    string({required_error: "Name is required"})
    .min(2, "username must be atleast 2 characters long.")
    .max(100, "username must be maximum 100 characters long."),
    email:z
    .string({required_error: "email is required"})
    .email("Invalid email address")
    .min(2, "email must be atleast 2 characters long.")
    .max(100, "email must be maximum 100 characters long."),
   
  

    password: z.string({
        required_error: "Password is required",
      })
      .min(6, "password must be atleast 6 characters long.")
      .max(8, "password must be maximum 8 characters long."),
      phone: z.string({
        required_error: "Phone number is required",
      })
      .min(10, "Phone number must be 10 digits")
      .max(10, "Phone number must be 10 digits"),
})

export const signinSchema = z.object({
  email:z
  .string({required_error: "email is required"})
  .email("Invalid email address")
  .min(2, "email must be atleast 2 characters long.")
  .max(100, "email must be maximum 100 characters long."),

  password: z.string({
    required_error: "Password is required",
  })
  .min(6, "password must be atleast 6 characters long.")
  .max(8, "password must be maximum 8 characters long.")
})


export const updateSchema=z.object({
  username:z.
  string({required_error: "Name is required"})
  .min(2, "username must be atleast 2 characters long.")
  .max(100, "username must be maximum 100 characters long."),
  email:z
  .string({required_error: "email is required"})
  .email("Invalid email address")
  .min(2, "email must be atleast 2 characters long.")
  .max(100, "email must be maximum 100 characters long."),
 

    phone: z.string({
      required_error: "Phone number is required",
    })
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
})
