"use client";

import React, { useState } from "react";
import { Mail, Trash2, CheckCircle2, Eye } from "lucide-react";
import { ContactMessage } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

const MOCK_MESSAGES: ContactMessage[] = [
  {
    id: "msg-1",
    name: "Jean-Baptiste Pierre",
    email: "jb.pierre@gmail.com",
    phone: "+509 3412-8890",
    subject: "Demande d'information sur la mutuelle de santé",
    message:
      "Bonjour l'équipe MUSACA, je souhaite connaître les démarches d'adhésion pour une famille de 4 personnes résidant à Canaan.",
    is_read: false,
    is_archived: false,
    created_at: "2026-08-30T14:20:00Z",
  },
  {
    id: "msg-2",
    name: "Marie-Thérèse Joseph",
    email: "mt.joseph@outlook.com",
    phone: "+509 4122-3344",
    subject: "Proposition de partenariat WASH",
    message:
      "Notre comité de quartier souhaite collaborer avec la MUSACA pour la distribution de kits de traitement d'eau potable.",
    is_read: true,
    is_archived: false,
    created_at: "2026-08-28T09:10:00Z",
  },
];

export default function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>(MOCK_MESSAGES);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const toggleReadStatus = (id: string) => {
    setMessages(
      messages.map((m) => {
        if (m.id === id) {
          const nextState = !m.is_read;
          showToast(nextState ? "Marqué comme lu" : "Marqué comme non lu", "info");
          return { ...m, is_read: nextState };
        }
        return m;
      })
    );
  };

  const handleDelete = (id: string) => {
    setMessages(messages.filter((m) => m.id !== id));
    showToast("Message supprimé.", "info");
    setSelectedMessage(null);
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
            {messages.map((msg) => (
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
                      if (!msg.is_read) toggleReadStatus(msg.id);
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
            ))}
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

            <div className="p-4 border border-neutral-300 bg-white rounded-none text-neutral-800 leading-relaxed font-normal">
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
