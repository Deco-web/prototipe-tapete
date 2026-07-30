import type { OrderStatusEvent } from "@prisma/client";
import { ORDER_STATUS_LABELS } from "./status-badge";

export function OrderTimeline({ events }: { events: OrderStatusEvent[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {events.map((event, i) => (
        <li key={event.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              className={`h-3 w-3 rounded-full ${
                i === events.length - 1 ? "bg-brand-green" : "bg-brand-green/30"
              }`}
            />
            {i < events.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
          </div>
          <div className="pb-4">
            <p className="text-sm font-medium">{ORDER_STATUS_LABELS[event.status]}</p>
            <p className="text-xs text-ink/50">
              {new Intl.DateTimeFormat("pt-BR", {
                dateStyle: "short",
                timeStyle: "short",
              }).format(event.createdAt)}
            </p>
            {event.note && <p className="mt-1 text-sm text-ink/70">{event.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
