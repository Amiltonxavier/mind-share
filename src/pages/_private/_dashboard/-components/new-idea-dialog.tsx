import { Dialog } from "radix-ui";
import { Heading4 } from "../../../../components/headering/h4";
import { useForm } from "react-hook-form";
import { newIdeaSchema } from "../-schema";
import type { NewIdeaDTO } from "../-dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "../../../../libs/ultis";
import { Label } from "../../../../components/label";

interface Props {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export const NewIdeaDialog = ({ onOpenChange, open }: Props) => {
  const form = useForm<NewIdeaDTO>({
    resolver: zodResolver(newIdeaSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = async (data: NewIdeaDTO) => {
    console.log(data);
  };

  const isErrorTitle = form.formState.errors.title !== undefined;
  const isErrorDescription = form.formState.errors.description !== undefined;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="DialogOverlay" />
        <Dialog.Content className="DialogContent">
          <div>
            <Heading4>Compartilhe sua ideia</Heading4>
            <p className="text-gray-600 text-xs">
              Adicione uma nova ideia para seu time
            </p>

            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex flex-col space-y-2">
                <Label>Título</Label>
                <input
                  {...form.register("title")}
                  className={cn(
                    "text-sm text-gray-700  border-none  py-2 px-[9.5px] rounded-lg outline-none hover:ring-blue-500 ring-2 ring-gray-100 focus:ring-blue-500 focus:border-blue-500",
                    isErrorTitle && "ring-red-500",
                  )}
                  placeholder="Dê um nome para a ideia"
                />
                {isErrorTitle && (
                  <p className="text-red-500 text-xs">
                    {form.formState.errors.title?.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <Label>Descrição</Label>
                <textarea
                  {...form.register("description")}
                  className={cn(
                    "text-sm text-gray-700  border-none  py-2 px-[9.5px] rounded-lg outline-none hover:ring-blue-500 ring-2 ring-gray-100 focus:ring-blue-500 focus:border-blue-500",
                    isErrorDescription && "ring-red-500",
                  )}
                  placeholder="Descreva sua ideia"
                  rows={6}
                />
                {isErrorDescription && (
                  <p className="text-red-500 text-xs">
                    {form.formState.errors.description?.message}
                  </p>
                )}
              </div>

              <div className="mt-auto flex gap-2">
                <Dialog.Close asChild>
                  <button type="button">Cancelar</button>
                </Dialog.Close>
                <button
                  type="submit"
                  className="outline-none w-full cursor-pointer text-white text-sm font-medium bg-indigo-700 rounded-lg p-2 hover:bg-indigo-700/85 transition-all duration-100"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
