"use client";

import React, { useState, useEffect } from "react";
import { FolderKanban, Plus, Trash2, Edit3, MapPin } from "lucide-react";
import { Project } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

export default function AdminProjetsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Erreur lors du chargement des projets", "error");
    } else {
      setProjects(data as Project[]);
    }
    setIsLoading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("Le projet a été supprimé.", "success");
    }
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
            {isLoading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-neutral-500">
                  Chargement des projets...
                </td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-neutral-500">
                  Aucun projet trouvé.
                </td>
              </tr>
            ) : (
              projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-neutral-50">
                  <td className="p-4 font-bold text-neutral-900">{proj.title}</td>
                  <td className="p-4">
                    <Badge variant="primary">{proj.domain}</Badge>
                  </td>
                  <td className="p-4 text-neutral-600">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{proj.location || "Non spécifié"}</span>
                    </span>
                  </td>
                  <td className="p-4">
                    {proj.status === "ongoing" && <Badge variant="success">En cours</Badge>}
                    {proj.status === "completed" && <Badge variant="outline">Terminé</Badge>}
                    {proj.status === "draft" && <Badge variant="danger">Brouillon</Badge>}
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
