import { MessageSquare, ThumbsUp } from "lucide-react";

export interface User {
  id: number;
  name: string;
}

export interface Idea {
  id: number;
  title: string;
  description: string;
  likes: number;
  comments: number;
  createdAt: Date;
  user: User;
}

interface Props {
  idea: Idea;
}

export const IdeaCard = ({ idea }: Props) => {
  return (
    <div className="flex flex-col space-y-3 p-5 ring-2 ring-gray-200 rounded-[10px]">
      <div className="flex space-x-2 items-center">
        <div className="rounded-full flex size-6 items-center justify-center bg-gray-900">
          <span className="font-medium text-gray-50 text-xs">
            {idea.user.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>
        <h3 className="text-xs text-gray-600">{idea.user.name}</h3>
      </div>

      <div>
        <h3 className="text-gray-800 text-[16px] font-medium line-clamp-1">
          {idea.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2">{idea.description}</p>
      </div>

      <footer className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            title="comentários"
            className="flex items-center ring-1 ring-gray-200 rounded-lg px-2 mr-2"
          >
            <MessageSquare className="mr-2 size-3.5 text-indigo-500" />
            <span className="text-gray-900 text-sm font-medium">
              {idea.comments}
            </span>
          </button>

          <button className="flex items-center ring-1 ring-gray-200 rounded-lg px-2">
            <ThumbsUp className="mr-2 size-3.5 text-green-500" />
            <span className="text-gray-900 text-sm font-medium">
              {idea.likes}
            </span>
          </button>
        </div>

        <span className="text-gray-600 text-xs font-medium">
          {idea.createdAt.toLocaleDateString("pt-PT")}
        </span>
      </footer>
    </div>
  );
};
