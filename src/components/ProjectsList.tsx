import React from "react";
import { VideoProject } from "../types";
import { Film, Play, Edit3, Trash2, Download, Plus, Clock, Sparkles } from "lucide-react";

interface ProjectsListProps {
  projects: VideoProject[];
  onOpenProject: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onCreateNew: () => void;
}

export const ProjectsList: React.FC<ProjectsListProps> = ({
  projects,
  onOpenProject,
  onDeleteProject,
  onCreateNew,
}) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
            <Film className="w-5 h-5 text-amber-400" />
            <span>Meus Projetos de Vídeo ({projects.length})</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Histórico completo de projetos criados com IA prontos para reprodução e edição na timeline.
          </p>
        </div>

        <button
          onClick={onCreateNew}
          className="py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center space-x-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Vídeo</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
          <Film className="w-12 h-12 mx-auto text-slate-600" />
          <h3 className="text-base font-bold text-slate-200">Nenhum projeto ainda</h3>
          <p className="text-xs">Clique no botão abaixo para criar o seu primeiro vídeo com IA.</p>
          <button
            onClick={onCreateNew}
            className="py-2 px-4 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
          >
            Criar Primeiro Vídeo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="group rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-amber-500/40 transition flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Thumbnail Container */}
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 p-3 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black px-2 py-0.5 rounded bg-amber-500 text-slate-950 uppercase">
                        {proj.platform}
                      </span>
                      <span className="text-[10px] font-mono bg-black/70 px-2 py-0.5 rounded text-amber-300 border border-amber-400/20">
                        {proj.aspectRatio} • {proj.resolution}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenProject(proj.id)}
                      className="w-10 h-10 rounded-full bg-amber-500/90 text-slate-950 font-bold flex items-center justify-center mx-auto opacity-0 group-hover:opacity-100 transition duration-300 transform group-hover:scale-110 shadow-xl"
                    >
                      <Play className="w-5 h-5 ml-0.5" />
                    </button>

                    <div className="flex items-center space-x-1 text-[10px] text-slate-300">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>{proj.durationSeconds} segundos</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-white line-clamp-1">{proj.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{proj.description}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs">
                <button
                  onClick={() => onOpenProject(proj.id)}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-bold hover:bg-amber-500/30 transition flex items-center space-x-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar na Timeline</span>
                </button>

                <button
                  onClick={() => onDeleteProject(proj.id)}
                  className="p-1.5 rounded-xl text-slate-500 hover:text-red-400 hover:bg-slate-800 transition"
                  title="Eliminar projeto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
