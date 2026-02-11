import z from "zod";



export const LoginFormSchema= z.object({
  email:z.string().email("Email invalido"),
  password: z.string().min(6,"debe tener al menos 6 caracteres")
})