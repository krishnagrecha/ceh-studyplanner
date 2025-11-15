import { useMemo } from "react";
import type { StudyProgress } from "./Dashboard";
import { TOTAL_DAYS, TOTAL_CHAPTERS } from "@/lib/schedule-data";
import ProgressCard from "./ProgressCard";
import { CheckCircle2, BookOpen } from "lucide-react";

interface ProgressViewProps {
  studyProgress: StudyProgress;
}

export default function ProgressView({ studyProgress }: ProgressViewProps) {
  const {
    completedSlots,
    totalSlots,
    completionPercentage,
    completedChaptersCount,
  } = useMemo(() => {
    const totalSlots = TOTAL_DAYS * 4;
    const completedSlots = Object.values(studyProgress).filter(Boolean).length;
    const completionPercentage = (completedSlots / totalSlots) * 100;

    let completedChaptersCount = 0;
    for (let day = 1; day <= TOTAL_CHAPTERS; day++) {
      const slotsDone = [
        studyProgress[`Day_${day}_Slot_0`], // Study
        studyProgress[`Day_${day}_Slot_1`], // Practice
        studyProgress[`Day_${day}_Slot_2`], // Recall
      ].filter(Boolean).length;

      if (slotsDone >= 2) {
        completedChaptersCount++;
      }
    }
    return {
      completedSlots,
      totalSlots,
      completionPercentage,
      completedChaptersCount,
    };
  }, [studyProgress]);

  return (
    <div className="bg-card/50 p-6 sm:p-10 rounded-xl shadow-lg border-t-4 border-primary max-w-4xl mx-auto">
      <div className="space-y-8">
        <div className="text-4xl font-extrabold text-primary text-center font-headline">
          Your Study Progress Snapshot
        </div>

        <ProgressCard
          title="Total Study Slots Completed"
          icon={<CheckCircle2 className="h-6 w-6 text-teal-600" />}
          completed={completedSlots}
          total={totalSlots}
          percentage={(completedSlots / totalSlots) * 100}
          footerText={`${completionPercentage.toFixed(1)}% of your scheduled time is complete.`}
          color="teal"
        />

        <ProgressCard
          title={`Chapters Completed (Goal: ${TOTAL_CHAPTERS})`}
          icon={<BookOpen className="h-6 w-6 text-cyan-600" />}
          completed={completedChaptersCount}
          total={TOTAL_CHAPTERS}
          percentage={(completedChaptersCount / TOTAL_CHAPTERS) * 100}
          footerText={`Days ${TOTAL_CHAPTERS + 1}-30 are dedicated to comprehensive review.`}
          color="cyan"
          isGoalComplete={completedChaptersCount === TOTAL_CHAPTERS}
        />
        
        <div className="text-center text-sm text-primary/80">
            Keep pushing—every checked box is a step closer to your goal!
        </div>
      </div>
    </div>
  );
}
