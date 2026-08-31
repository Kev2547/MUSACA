"use client";

import React, { useState } from "react";
import { FolderKanban, Plus, Trash2, Edit3, MapPin } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data/mock-data";
import { Project } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

export default function AdminProjetsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showToast("Le projet a été supprimé.", "info");
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <FolderKanban className="w-4 h-4" />
            <span>Réalisations</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Projets
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={() => showToast("Formulaire de création de projet disponible.", "info")}>
          <Plus className="w-4 h-4 mr-2" />
          <span>Ajouter un Projet</span>
        </Button>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Titre du Projet</th>
              <th className="p-4">Domaine</th>
              <th className="p-4">Localisation</th>
              <th className="p-4">Statut</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {projects.map((proj) => (
              <tr key={proj.id} className="hover:bg-neutral-50">
                <td className="p-4 font-bold text-neutral-900">{proj.title}</td>
                <td className="p-4">
                  <Badge variant="primary">{proj.domain}</Badge>
                </td>
                <td className="p-4 text-neutral-600">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{proj.location || "Canaan, Haïti"}</span>
                  </span>
                </td>
                <td className="p-4">
                  <Badge variant="success">En cours</Badge>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => handleDelete(proj.id)}
                    className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
