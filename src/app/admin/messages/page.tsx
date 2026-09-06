"use client";

import React, { useState, useEffect } from "react";
import { Mail, Trash2, CheckCircle2, Eye } from "lucide-react";
import { ContactMessage } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

export default function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Erreur lors du chargement des messages", "error");
    } else {
      setMessages(data as ContactMessage[]);
    }
    setIsLoading(false);
  };

  const toggleReadStatus = async (id: string, currentStatus: boolean) => {
    const nextState = !currentStatus;
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: nextState })
      .eq("id", id);

    if (error) {
      showToast("Erreur lors de la mise à jour.", "error");
    } else {
      setMessages(
        messages.map((m) => (m.id === id ? { ...m, is_read: nextState } : m))
      );
      showToast(nextState ? "Marqué comme lu" : "Marqué comme non lu", "info");
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setMessages(messages.filter((m) => m.id !== id));
      showToast("Message supprimé.", "success");
      setSelectedMessage(null);
    }
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <Mail className="w-4 h-4" />
            <span>Boîte de réception</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Messages de Contact
          </h1>
        </div>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Expéditeur</th>
              <th className="p-4">Sujet</th>
              <th className="p-4">Téléphone</th>
              <th className="p-4">Statut</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Chargement des messages...
                </td>
              </tr>
            ) : messages.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Aucun message trouvé.
                </td>
              </tr>
            ) : (
              messages.map((msg) => (
                <tr
                  key={msg.id}
                  className={`hover:bg-neutral-50 ${!msg.is_read ? "bg-sky-50/40 font-bold" : ""}`}
                >
                  <td className="p-4 text-neutral-900">
                    <div>{msg.name}</div>
                    <div className="text-[10px] text-neutral-500 font-mono">{msg.email}</div>
                  </td>
                  <td className="p-4 text-neutral-800 font-semibold">{msg.subject}</td>
                  <td className="p-4 text-neutral-600 font-mono">{msg.phone || "-"}</td>
                  <td className="p-4">
                    {msg.is_read ? (
                      <Badge variant="outline">Lu</Badge>
                    ) : (
                      <Badge variant="accent">Nouveau</Badge>
                    )}
                  </td>
                  <td className="p-4 text-neutral-500">{formatDate(msg.created_at)}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedMessage(msg);
                        if (!msg.is_read) toggleReadStatus(msg.id, msg.is_read);
                      }}
                      className="p-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none"
                      title="Lire le message"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(msg.id)}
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

      {selectedMessage && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedMessage(null)}
          title={`Message de ${selectedMessage.name}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-none space-y-1">
              <p>
                <strong>Sujet :</strong> {selectedMessage.subject}
              </p>
              <p>
                <strong>Email :</strong> {selectedMessage.email}
              </p>
              <p>
                <strong>Téléphone :</strong> {selectedMessage.phone || "Non renseigné"}
              </p>
              <p>
                <strong>Date :</strong> {formatDate(selectedMessage.created_at)}
              </p>
            </div>

            <div className="p-4 border border-neutral-300 bg-white rounded-none text-neutral-800 leading-relaxed font-normal whitespace-pre-wrap">
              {selectedMessage.message}
            </div>

            <div className="flex justify-end pt-4 border-t border-neutral-200">
              <button
                onClick={() => handleDelete(selectedMessage.id)}
                className="px-3 py-1.5 bg-red-600 text-white font-bold uppercase tracking-wider text-xs rounded-none"
              >
                Supprimer
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
