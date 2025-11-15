import DayCard from "./DayCard";
import type { StudyProgress } from "./Dashboard";

interface ScheduleViewProps {
  studyProgress: StudyProgress;
  onToggleComplete: (slotId: string) => void;
  totalDays: number;
}

export default function ScheduleView({
  studyProgress,
  onToggleComplete,
  totalDays,
}: ScheduleViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: totalDays }).map((_, index) => {
        const day = index + 1;
        return (
          <DayCard
            key={day}
            day={day}
            studyProgress={studyProgress}
            onToggleComplete={onToggleComplete}
          />
        );
      })}
    </div>
  );
}
