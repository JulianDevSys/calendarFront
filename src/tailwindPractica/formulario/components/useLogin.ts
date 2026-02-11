/* import { useState } from "react"
import type { LoginFormData } from "./loginForm.type"
import { Login } from "../service/login"
import { LoginFormSchema } from "./loginForm.schema"

export const useLogin = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setErrors((prev) => ({ ...prev, [name]: undefined })) 
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const parsed = LoginFormSchema.safeParse(formData)

    if (!parsed.success) {
      const fieldErrors: { email?: string; password?: string } = {}
      parsed.error.errors.forEach((err) => {
        const fieldName = err.path[0] as "email" | "password"
        fieldErrors[fieldName] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    try {
      setLoading(true)
      const response = await Login(parsed.data)
      setUser(response)
    } catch (err: any) {
      setErrors({ email: err.message }) 
    } finally {
      setLoading(false)
    }
  }

  return {
    formData,
    errors,
    user,
    loading,
    handleChange,
    handleSubmit,
  }
}
 */