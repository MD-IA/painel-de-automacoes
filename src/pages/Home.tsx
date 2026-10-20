import { CalendarClock, FileHeart, ListChecks, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { Card } from "../components/ui";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [stats, setStats] = useState({ automations: 0, scheduled: 0, prontuarios: 0 });
  const [contaId, setContaId] = useState("");

  useEffect(() => {
    (async () => {
      const [a, s, p] = await Promise.all([
        supabase.from("automations").select("id", { count: "exact", head: true }),
        supabase.from("automations").select("id", { count: "exact", head: true }).eq("is_scheduled", true).eq("schedule_enabled", true),
        supabase.from("prontuarios").select("id", { count: "exact", head: true }),
      ]);
      setStats({ automations: a.count ?? 0, scheduled: s.count ?? 0, prontuarios: p.count ?? 0 });
    })();
  }, []);

  const cards = [
    { label: "Automações", value: stats.automations, icon: Zap, to: "/admin/automacoes" },
    { label: "Agendadas e ativas", value: stats.scheduled, icon: CalendarClock, to: "/admin/automacoes" },
    { label: "Prontuários", value: stats.prontuarios, icon: FileHeart, to: "/admin/prontuarios" },
  ];

  return (
    <AdminLayout title="Visão geral" subtitle="Gerencie e configure automações para seu CRM">
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={to}>
            <Card className="p-5 transition hover:border-brand-500 hover:shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{label}</p>
                <Icon className="h-4 w-4 text-brand-600" />
              </div>
              <p className="mt-2 text-3xl font-bold">{value}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <ListChecks className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold">Abrir configuração de uma conta</h2>
              <p className="text-sm text-slate-500">Informe o ID da conta CRM para configurar as automações dela.</p>
            </div>
          </div>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (contaId.trim()) window.location.assign(`/automacoes/${encodeURIComponent(contaId.trim())}`);
            }}
          >
            <input
              value={contaId}
              onChange={(e) => setContaId(e.target.value)}
              placeholder="ID da conta (ex: 123)"
              className="h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
            <button className="h-10 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700">Abrir</button>
          </form>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Como funciona</h2>
          <ol className="mt-3 space-y-3 text-sm text-slate-600">
            <li><b>1. Crie automações</b> no painel admin, com webhooks genéricos ou por prontuário.</li>
            <li><b>2. Configure por conta</b> em <code className="rounded bg-slate-100 px-1">/automacoes/[contaId]</code>: prontuário, tokens e variáveis.</li>
            <li><b>3. Execute ou agende</b> — manualmente na tela da conta ou automaticamente nos horários definidos.</li>
          </ol>
        </Card>
      </div>
    </AdminLayout>
  );
}
