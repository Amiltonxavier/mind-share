import { createFileRoute } from "@tanstack/react-router";
import { IdeaCard } from "../../../components/idea-card";
import { Lightbulb, MessageSquare, Plus, ThumbsUp } from "lucide-react";
import React from "react";
import { NewIdeaDialog } from "./-components/new-idea-dialog";

export const Route = createFileRoute("/_private/_dashboard/")({
  component: RouteComponent,
});

const ideaArray = [
  {
    id: 1,
    title: "Rede Social de Livros",
    description:
      "Uma rede social dedicada a amantes de livros, onde usuários podem compartilhar leituras, avaliações e recomendações.",
    likes: 10,
    comments: 5,
    createdAt: new Date(),
    user: {
      id: 1,
      name: "John Doe",
    },
  },
  {
    id: 2,
    title: "Aplicativo de Monitoramento de Saúde",
    description:
      "Plataforma inovadora para acompanhar a saúde e o bem-estar, oferecendo métricas, insights personalizados e lembretes.",
    likes: 20,
    comments: 10,
    createdAt: new Date(),
    user: {
      id: 2,
      name: "Jane Doe",
    },
  },
  {
    id: 3,
    title: "Gestor de Finanças Pessoais",
    description:
      "Aplicação para controle de despesas, receitas e metas financeiras, com gráficos claros e relatórios mensais.",
    likes: 5,
    comments: 1,
    createdAt: new Date(),
    user: {
      id: 3,
      name: "João Silva",
    },
  },
  {
    id: 4,
    title: "Plataforma de Estudos Online",
    description:
      "Sistema de ensino digital com cursos, trilhas de aprendizagem e acompanhamento de progresso do aluno.",
    likes: 12,
    comments: 3,
    createdAt: new Date(),
    user: {
      id: 4,
      name: "Maria Fernandes",
    },
  },
  {
    id: 5,
    title: "App de Organização de Tarefas",
    description:
      "Ferramenta simples e eficiente para gerenciar tarefas diárias, prazos e prioridades em um só lugar.",
    likes: 8,
    comments: 2,
    createdAt: new Date(),
    user: {
      id: 5,
      name: "Carlos Mendes",
    },
  },
  {
    id: 6,
    title: "Marketplace de Serviços Locais",
    description:
      "Plataforma que conecta prestadores de serviços locais a clientes, facilitando a contratação e avaliação.",
    likes: 18,
    comments: 7,
    createdAt: new Date(),
    user: {
      id: 6,
      name: "Fernanda Costa",
    },
  },
];

function RouteComponent() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <div className="p-12 h-full space-y-8 overflow-auto">
        <div className="flex justify-between items-center space-y-3">
          <div className="flex flex-col space-y-3">
            <h2 className="text-purple-600 text-2xl font-semibold">Ideias</h2>
            <div className="flex items-center justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="rounded-lg p-2 shadow bg-purple-200 flex items-center text-gray-900 text-xs font-medium">
                  <Lightbulb className="mr-2 size-4" />
                  <span>2 ideias</span>
                </div>
                <div className="rounded-lg p-2 shadow bg-blue-200 flex items-center text-gray-900 text-xs font-medium">
                  <MessageSquare className="mr-2 size-4" />
                  <span>6 comentários</span>
                </div>
                <div className="rounded-lg p-2 shadow bg-green-200 flex items-center text-gray-900 text-xs font-medium">
                  <ThumbsUp className="mr-2 size-4" />
                  <span>18 votos</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="outline-none flex items-center  cursor-pointer text-white text-sm font-medium bg-indigo-700 rounded-lg px-4 py-2 hover:bg-indigo-700/85 transition-all duration-100"
            >
              <Plus className="size-4 mr-2" />
              Nova ideia
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
          {ideaArray.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </div>

      {open && (
        <NewIdeaDialog open={open} onOpenChange={() => setOpen(false)} />
      )}
    </>
  );
}
