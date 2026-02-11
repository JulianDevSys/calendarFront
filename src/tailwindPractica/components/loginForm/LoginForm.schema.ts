import {z} from 'zod';

export const LoginShema= z.object({
  email:z.string().email('Email no valido'),
  password:z.string().min(6,"minimo 6 caracteres"),
})