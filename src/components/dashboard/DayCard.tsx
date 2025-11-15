import { CHAPTER_NAMES, SLOTS, TOTAL_CHAPTERS, getActivityText } from "@/lib/schedule-data";
import SlotItem from "./SlotItem";
import type { StudyProgress } from "./Dashboard";

interface DayCardProps {
  day: number;
  studyProgress: StudyProgress;
  onToggleComplete: (slotId: string) => void;
}

export default function DayCard({ day, studyProgress, onToggleComplete }: DayCardProps) {
  let mainFocus: string;
  let focusColorClass: string;
  let bgColorClass: string;

  if (day <= TOTAL_CHAPTERS) {
    mainFocus = `${day}. ${CHAPTER_NAMES[day - 1]}`;
    focusColorClass = "text-teal-700 dark:text-teal-400";
    bgColorClass = "bg-teal-50/20 dark:bg-teal-900/10";
  } else {
    mainFocus = "Comprehensive Review & Final Prep";
    focusColorClass = "text-cyan-700 dark:text-cyan-400";
    bgColorClass = "bg-cyan-50/20 dark:bg-cyan-900/10";
  }

  return (
    <div
      className={`p-4 rounded-xl border border-gray-200/80 dark:border-gray-800/80 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1 ${bgColorClass}`}
    >
      <h2 className="text-xl font-bold mb-2 text-foreground/90 font-headline">Day {day}</h2>
      <h3 className={`text-base font-semibold mb-3 ${focusColorClass}`}>
        {mainFocus}
      </h3>
      <ul className="space-y-2 text-sm">
        {SLOTS.map((slot, slotIndex) => {
          const slotId = `Day_${day}_Slot_${slotIndex}`;
          const isCompleted = !!studyProgress[slotId];
          const activityText = getActivityText(day, slotIndex);

          return (
            <SlotItem
              key={slotId}
              slotId={slotId}
              slot={slot}
              activityText={activityText}
              isCompleted={isCompleted}
              onToggleComplete={onToggleComplete}
            />
          );
        })}
      </ul>
    </div>
  );
}
