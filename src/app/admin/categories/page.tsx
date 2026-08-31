"use client";

import React, { useState } from "react";
import { FolderTree, Plus, Trash2, Edit3 } from "lucide-react";
import { MOCK_CATEGORIES } from "@/lib/data/mock-data";
import { Category } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function AdminCategoriesPage() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      description,
      created_at: new Date().toISOString(),
    };

    setCategories([...categories, newCat]);
    showToast("Catégorie créée avec succès !", "success");
    setIsModalOpen(false);
    setName("");
    setDescription("");
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
    showToast("Catégorie supprimée.", "info");
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <FolderTree className="w-4 h-4" />
            <span>Taxonomie</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Catégories
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          <span>Nouvelle Catégorie</span>
        </Button>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Nom</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Description</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-neutral-50">
                <td className="p-4 font-bold text-neutral-900">{cat.name}</td>
                <td className="p-4 font-mono text-neutral-500">{cat.slug}</td>
                <td className="p-4 text-neutral-600">{cat.description || "-"}</td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => handleDelete(cat.id)}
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Créer une Catégorie">
        <form onSubmit={handleAddCategory} className="space-y-4">
          <Input
            label="Nom de la catégorie *"
            placeholder="Ex: Nutrition Communautaire"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Description"
            placeholder="Ex: Projets et actualités relatifs à la nutrition..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Enregistrer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
