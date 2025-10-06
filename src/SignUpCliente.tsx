import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";

const clienteSchema = z.object({
  primerNombre: z.string().min(1, "Requerido"),
  segundoNombre: z.string().min(1, "Requerido"),
  primerApellido: z.string().min(1, "Requerido"),
  segundoApellido: z.string().min(1, "Requerido"),
  tipoDocumento: z.string().min(1, "Requerido"),
  numeroDocumento: z.string().min(1, "Requerido"),
  direccion: z.string().min(1, "Requerido"),
  telefono: z
    .string()
    .min(1, "Requerido")
    .regex(/^[0-9 +\-()]{7,}$/i, "Teléfono inválido"),
  email: z.string().min(1, "Requerido").email("Correo inválido"),
});
type ClienteForm = z.infer<typeof clienteSchema>;

function Field({
  label,
  children,
  error,
}: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
function Input(
  props: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
) {
  const { invalid, className, ...rest } = props;
  return (
    <input
      className={clsx(
        "w-full rounded-xl border px-3 py-2 text-sm outline-none",
        invalid
          ? "border-red-500 focus:ring-2 focus:ring-red-200"
          : "border-gray-300 focus:ring-2 focus:ring-[#4a68c6]/40",
        className
      )}
      {...rest}
    />
  );
}
function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }
) {
  const { invalid, className, children, ...rest } = props;
  return (
    <select
      className={clsx(
        "w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none",
        invalid
          ? "border-red-500 focus:ring-2 focus:ring-red-200"
          : "border-gray-300 focus:ring-2 focus:ring-[#4a68c6]/40",
        className
      )}
      {...rest}
    >
      {children}
    </select>
  );
}
export default function SignUpCliente() {
  const [message, setMessage] = useState<string | null>(null);

  const defaultValues = useMemo<ClienteForm>(
    () => ({
      primerNombre: "",
      segundoNombre: "",
      primerApellido: "",
      segundoApellido: "",
      tipoDocumento: "",
      numeroDocumento: "",
      direccion: "",
      telefono: "",
      email: "",
    }),
    []
  );

  const {
    register,
    formState: { errors },
    getValues,
    trigger,
  } = useForm<ClienteForm>({
    resolver: zodResolver(clienteSchema),
    defaultValues,
  });

  async function onSubmit() {
    const valid = await trigger();
    if (!valid) {
      setMessage("Debe llenar todos los campos solicitados");
      return;
    }
    const emails = JSON.parse(localStorage.getItem("pm_registered_emails") || "[]");
    const email = getValues().email.toLowerCase();
    if (emails.includes(email)) {
      setMessage("⚠️ Ya existe un usuario con ese correo");
    } else {
      emails.push(email);
      localStorage.setItem("pm_registered_emails", JSON.stringify(emails));
      setMessage("Ha sido correctamente registrado como Cliente");
    }
  }

  return (
    <div className="w-[min(700px,92vw)]">
      <h2 className="text-2xl font-bold text-[#5a7de2]">Crear cuenta</h2>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Primer Nombre" error={errors.primerNombre?.message}>
            <Input
              {...register("primerNombre")}
              invalid={!!errors.primerNombre}
              placeholder="Ej: Ana"
            />
          </Field>
          <Field label="Segundo Nombre" error={errors.segundoNombre?.message}>
            <Input
              {...register("segundoNombre")}
              invalid={!!errors.segundoNombre}
              placeholder="Ej: Sofía"
            />
          </Field>
          <Field label="Primer Apellido" error={errors.primerApellido?.message}>
            <Input
              {...register("primerApellido")}
              invalid={!!errors.primerApellido}
              placeholder="Ej: Henao"
            />
          </Field>
          <Field label="Segundo Apellido" error={errors.segundoApellido?.message}>
            <Input
              {...register("segundoApellido")}
              invalid={!!errors.segundoApellido}
              placeholder="Ej: Gómez"
            />
          </Field>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Tipo de documento" error={errors.tipoDocumento?.message}>
            <Select {...register("tipoDocumento")} invalid={!!errors.tipoDocumento}>
              <option value="">Selecciona…</option>
              <option value="CC">Cédula de Ciudadanía</option>
              <option value="CE">Cédula de Extranjería</option>
              <option value="TI">Tarjeta de Identidad</option>
              <option value="PA">Pasaporte</option>
            </Select>
          </Field>
          <Field label="No. de documento" error={errors.numeroDocumento?.message}>
            <Input
              {...register("numeroDocumento")}
              invalid={!!errors.numeroDocumento}
              placeholder="Ej: 1234567890"
            />
          </Field>
        </div>

        <Field label="Dirección" error={errors.direccion?.message}>
          <Input
            {...register("direccion")}
            invalid={!!errors.direccion}
            placeholder="Ej: Calle 10 # 20-30"
          />
        </Field>

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Teléfono" error={errors.telefono?.message}>
            <Input
              {...register("telefono")}
              invalid={!!errors.telefono}
              placeholder="Ej: 300 123 4567"
            />
          </Field>
          <Field label="Correo electrónico" error={errors.email?.message}>
            <Input
              type="email"
              {...register("email")}
              invalid={!!errors.email}
              placeholder="Ej: ana@mail.com"
            />
          </Field>
        </div>

        <button
          type="button"
          onClick={onSubmit}
          className="w-full rounded-xl bg-[#5a7de2] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#4a68c6]"
        >
          Crear cuenta
        </button>
      </div>

      {message && <div className="mt-4 text-sm text-center text-gray-700">{message}</div>}
    </div>
  );
}