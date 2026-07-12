import { ClipboardList } from "lucide-react";
import { Card } from "@/components/ui/card";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card className="grid place-items-center py-12 text-center">
      <ClipboardList className="size-10 text-med-700" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-black text-slate-950">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
    </Card>
  );
}
