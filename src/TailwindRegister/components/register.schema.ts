import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(3, "No puede ser menor a 3 el nombre")
      .nonempty("El nombre es obligatorio"),
    lastname: z
      .string()
      .min(3, "No puede ser menor a 3 el apellido")
      .nonempty("El apellido es obligatorio"),
    typeDocumentId: z
      .number()
      .min(1, "Debes seleccionar un tipo de documento"),
    documentNumber: z
      .string()
      .min(5, "No puede ser menor a 5 el número de documento")
      .nonempty("El número de documento es obligatorio"),
    departmentId: z
      .number()
      .min(1, "Debes seleccionar un departamento"),
    cityId: z
      .number()
      .min(1, "Debes seleccionar una ciudad"),
    email: z
      .string()
      .email("El correo no es válido")
      .nonempty("El correo es obligatorio"),
    password: z
      .string()
      .min(6, "La contraseña debe ser mayor a 6 caracteres")
      .nonempty("La contraseña es obligatoria"),
    confirmPassword: z
      .string()
      .nonempty("La confirmación de la contraseña es obligatoria"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
