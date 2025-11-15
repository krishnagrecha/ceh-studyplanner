import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  title: string;
  icon: React.ReactNode;
  completed: number;
  total: number;
  percentage: number;
  footerText: string;
  color: "teal" | "cyan";
  isGoalComplete?: boolean;
}

export default function ProgressCard({
  title,
  icon,
  completed,
  total,
  percentage,
  footerText,
  color,
  isGoalComplete = false,
}: ProgressCardProps) {
  const colorClasses = {
    teal: {
      bg: "bg-teal-50 dark:bg-teal-900/20",
      border: "border-teal-200 dark:border-teal-800",
      text: "text-teal-600 dark:text-teal-400",
      progress: "bg-teal-500",
      completeText: "text-green-600 dark:text-green-400"
    },
    cyan: {
      bg: "bg-cyan-50 dark:bg-cyan-900/20",
      border: "border-cyan-200 dark:border-cyan-800",
      text: "text-cyan-600 dark:text-cyan-400",
      progress: "bg-cyan-500",
      completeText: "text-green-600 dark:text-green-400"
    },
  };

  const selectedColor = colorClasses[color];

  return (
    <div className={`p-4 sm:p-6 rounded-lg border ${selectedColor.bg} ${selectedColor.border}`}>
      <div className="flex justify-between items-center mb-3">
        <p className="text-xl font-semibold text-foreground/90 flex items-center gap-3">
          {icon}
          {title}
        </p>
        <span className={cn("text-3xl font-extrabold", isGoalComplete ? selectedColor.completeText : selectedColor.text)}>
          {completed} / {total}
        </span>
      </div>
      <Progress value={percentage} indicatorClassName={selectedColor.progress} />
      <p className="text-sm text-muted-foreground mt-2">{footerText}</p>
    </div>
  );
}
