import { createFileRoute } from "@tanstack/react-router";
import { signUpSchema } from "./-schema/sign-up";
import type { SignUpDTO } from "./-dto/sign-up.dto";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "../../../libs/ultis";

export const Route = createFileRoute("/_auth/sign-up/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  const form = useForm<SignUpDTO>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: SignUpDTO) => {
    console.log(data);
  };

  const isErrorName = form.formState.errors.name !== undefined;
  const isErrorInEmail = form.formState.errors.email !== undefined;
  const isErrorInPassword = form.formState.errors.password !== undefined;

  return (
    <div className="space-y-7 py-16">
      <img src="NavHeader.svg" alt="Logo" className="mx-auto" />
      <div className="space-y-7 bg-white p-7 rounded-xl">
        <div>
          <h2 className="text-gray-800 font-semibold text-xl">
            Crie sua conta
          </h2>
          <p className="text-gray-600 text-xs">
            Informe seu nome, e-mail e senha de acesso
          </p>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col space-y-7"
        >
          <div className="flex flex-col space-y-3">
            <label
              className={cn(
                "text-gray-900 text-sm font-medium",
                isErrorName && "text-red-500",
              )}
              htmlFor="name"
            >
              Nome
            </label>
            <input
              type="name"
              id="name"
              {...form.register("name")}
              placeholder="Digite seu nome"
              className={cn(
                "text-sm text-gray-700 border-none  py-2 px-[9.5px] rounded-lg outline-none hover:ring-blue-500 ring-2 hover:ring-2 ring-gray-100  focus:ring-blue-500",
                isErrorName &&
                  "ring-red-500 hover:ring-red-500  focus:ring-red-500",
              )}
            />
            {isErrorName && (
              <p className="text-red-500 text-xs">
                {form.formState.errors.name?.message}
              </p>
            )}
          </div>
          <div className="flex flex-col space-y-3">
            <label
              className={cn(
                "text-gray-900 text-sm font-medium",
                isErrorInEmail && "text-red-500",
              )}
              htmlFor="email"
            >
              E-mail
            </label>
            <input
              type="email"
              id="email"
              {...form.register("email")}
              placeholder="exemplo@mail.com"
              className={cn(
                "text-sm text-gray-700 border-none  py-2 px-[9.5px] rounded-lg outline-none hover:ring-blue-500 ring-2 hover:ring-2 ring-gray-100  focus:ring-blue-500",
                isErrorInEmail &&
                  "ring-red-500 hover:ring-red-500  focus:ring-red-500",
              )}
            />
            {isErrorInEmail && (
              <p className="text-red-500 text-xs">
                {form.formState.errors.email?.message}
              </p>
            )}
          </div>
          <div className="flex flex-col space-y-2">
            <label
              className="text-gray-900 text-sm font-medium"
              htmlFor="password"
            >
              Senha
            </label>
            <input
              type="password"
              placeholder="Digite sua senha"
              id="password"
              {...form.register("password")}
              className={cn(
                "text-sm text-gray-700  border-none  py-2 px-[9.5px] rounded-lg outline-none hover:ring-blue-500 ring-2 ring-gray-100 focus:ring-blue-500 focus:border-blue-500",
                isErrorInPassword && "ring-red-500",
              )}
            />
          </div>
          <button
            type="submit"
            className="outline-none w-full cursor-pointer text-white text-sm font-medium bg-indigo-700 rounded-lg p-2 hover:bg-indigo-700/85 transition-all duration-100"
          >
            Entrar
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl space-y-7 p-7">
        <div>
          <h3 className="text-gray-800 font-semibold text-xl">
            Já tem uma conta?
          </h3>
          <p className="text-gray-600 text-xs">Entre agora mesmo</p>
        </div>

        <button
          onClick={() => navigate({ to: "/" })}
          className="bg-gray-100 w-full cursor-pointer text-gray-700 py-2 text-sm font-medium rounded-lg transition-all duration-100"
        >
          Acessar conta
        </button>
      </div>
    </div>
  );
}
