import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface SlotItemProps {
  slotId: string;
  slot: { time: string; color: string; borderColor: string; };
  activityText: string;
  isCompleted: boolean;
  onToggleComplete: (slotId: string) => void;
}

export default function SlotItem({
  slotId,
  slot,
  activityText,
  isCompleted,
  onToggleComplete,
}: SlotItemProps) {
  return (
    <li
      className={cn(
        "p-3 rounded-lg border flex items-start justify-between transition-all duration-300 cursor-pointer group",
        slot.color,
        slot.borderColor,
        isCompleted
          ? "bg-emerald-100/60 dark:bg-emerald-900/30 border-emerald-400/50 dark:border-emerald-600/50"
          : "hover:bg-primary/5 dark:hover:bg-primary/10"
      )}
      onClick={() => onToggleComplete(slotId)}
    >
      <div className="flex-1 mr-4">
        <span className="font-mono text-xs text-muted-foreground block">{slot.time}</span>
        <span
          className={cn(
            "font-medium text-foreground/80 transition-all",
            isCompleted && "line-through opacity-70"
          )}
        >
          {activityText}
        </span>
      </div>
      <Checkbox
        checked={isCompleted}
        className="h-6 w-6 mt-1 pointer-events-none data-[state=checked]:bg-primary data-[state=checked]:border-primary-foreground/50"
        aria-label={`Mark as ${isCompleted ? 'incomplete' : 'complete'}`}
      />
    </li>
  );
}
