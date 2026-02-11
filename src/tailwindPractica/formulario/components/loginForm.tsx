import { useLogin } from "./useLogin"

export const LoginForm = () => {
  const { errors, formData, handleChange, handleSubmit, loading } = useLogin()

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        
        <div>
          <input
            type="text"
            placeholder="Email"
            name="email"
            value={formData.email}
            className="mb-1 p-2 border border-gray-300 rounded w-full"
            onChange={handleChange}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>


        <div>
          <input
            type="password"
            placeholder="Contraseña"
            name="password"
            value={formData.password}
            className="mb-1 p-2 border border-gray-300 rounded w-full"
            onChange={handleChange}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>

   
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {loading ? "Cargando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  )
}
