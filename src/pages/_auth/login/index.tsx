import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import type { LoginDTO } from "./-dto/login.dto";
import { cn } from "../../../libs/ultis";
import { loginSchema } from "./-schema/login";
import { zodResolver } from "@hookform/resolvers/zod";
export const Route = createFileRoute("/_auth/login/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  const form = useForm<LoginDTO>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isErrorInEmail = form.formState.errors.email !== undefined;
  const isErrorInPassword = form.formState.errors.password !== undefined;

  const onSubmit = async (data: LoginDTO) => {
    console.log(data);
  };
  return (
    <div className="space-y-7">
      <img src="NavHeader.svg" alt="Logo" className="mx-auto" />
      <div className="space-y-7 bg-white p-7 rounded-xl">
        <div>
          <h2 className="text-gray-800 font-semibold text-xl">
            Acesse a plataforma
          </h2>
          <p className="text-gray-600 text-xs">
            Entre usando seu e-mail e senha cadastrados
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
            Ainda não tem uma conta?
          </h3>
          <p className="text-gray-600 text-xs">Cadastre agora mesmo</p>
        </div>

        <button
          onClick={() => navigate({ to: "/sign-up" })}
          className="bg-gray-100 w-full cursor-pointer text-gray-700 py-2 text-sm font-medium rounded-lg transition-all duration-100"
        >
          Criar Conta
        </button>
      </div>
    </div>
  );
}
