import { useEffect } from "react";
import { UseCities } from "../hooks/useCities";
import { useDepartment } from "../hooks/useDepartment";
import { useTypeDocument } from "../hooks/useTypeDocument";
import { UseRegister } from "./useRegister";

export const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    errors,
    onsubmit,
    isPending,
  } = UseRegister();

  const {
    cities,
    fetchCities,
    loading: loadingCities,
    error: errorCities,
  } = UseCities();

  const {
    typeDocument,
    fetchTypeDocuments,
    loading: loadingTypeDocument,
    error: errorTypeDocuments,
  } = useTypeDocument();

  const {
    departments,
    fetchDepartments,
    loading: loadingDepartment,
    error: errorDepartments,
  } = useDepartment();

  useEffect(() => {
    fetchTypeDocuments();
    fetchDepartments();
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onsubmit)}
      noValidate
      className="max-w-md mx-auto bg-white p-8 rounded shadow space-y-4"
    >
      {/* Errores generales */}
      {errorDepartments && <p className="text-red-500">{errorDepartments}</p>}
      {errorTypeDocuments && <p className="text-red-500">{errorTypeDocuments}</p>}
      {errorCities && <p className="text-red-500">{errorCities}</p>}

      {/* Campos de texto */}
      <input type="text" {...register("name")} placeholder="Nombre" className="w-full border p-2 rounded" />
      {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

      <input type="text" {...register("lastname")} placeholder="Apellido" className="w-full border p-2 rounded" />
      {errors.lastname && <p className="text-red-500 text-sm">{errors.lastname.message}</p>}

      <input type="email" {...register("email")} placeholder="Correo electrónico" className="w-full border p-2 rounded" />
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

      <input type="password" {...register("password")} placeholder="Contraseña" className="w-full border p-2 rounded" />
      {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

      <input type="password" {...register("confirmPassword")} placeholder="Confirmar contraseña" className="w-full border p-2 rounded" />
      {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}

      <input type="text" {...register("documentNumber")} placeholder="Número de documento" className="w-full border p-2 rounded" />
      {errors.documentNumber && <p className="text-red-500 text-sm">{errors.documentNumber.message}</p>}

      {/* Select tipo de documento */}
      {loadingTypeDocument && <p className="text-gray-500 text-sm">Cargando tipos de documento...</p>}
      <select {...register("typeDocumentId")} disabled={loadingTypeDocument} className="w-full border p-2 rounded">
        <option value="">Selecciona tipo de documento</option>
        {typeDocument.map((doc) => (
          <option key={doc.id} value={doc.id}>{doc.nombre}</option>
        ))}
      </select>
      {errors.typeDocumentId && <p className="text-red-500 text-sm">{errors.typeDocumentId.message}</p>}

      {/* Select departamento */}
      {loadingDepartment && <p className="text-gray-500 text-sm">Cargando departamentos...</p>}
      <select
        {...register("departmentId")}
        disabled={loadingDepartment}
        onChange={(e) => {
          const id = Number(e.target.value);
          fetchCities(id);
        }}
        className="w-full border p-2 rounded"
      >
        <option value="">Selecciona un departamento</option>
        {departments.map((dep) => (
          <option key={dep.id} value={dep.id}>{dep.nombre}</option>
        ))}
      </select>
      {errors.departmentId && <p className="text-red-500 text-sm">{errors.departmentId.message}</p>}

      {/* Select ciudad */}
      {loadingCities && <p className="text-gray-500 text-sm">Cargando ciudades...</p>}
      <select {...register("cityId")} disabled={loadingCities} className="w-full border p-2 rounded">
        <option value="">Selecciona una ciudad</option>
        {cities.map((city) => (
          <option key={city.id} value={city.id}>{city.nombre}</option>
        ))}
      </select>
      {errors.cityId && <p className="text-red-500 text-sm">{errors.cityId.message}</p>}

      {/* Botón de envío */}
      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        {isPending ? "Registrando..." : "Registrarse"}
      </button>
    </form>
  );
};
