export const CHAPTER_NAMES: string[] = [
  "Introduction to ethical hacking",
  "Foot printing and reconnaissance",
  "Scanning networks",
  "Enumeration",
  "Vulnerability analysis",
  "System hacking",
  "Malware threats",
  "Sniffing",
  "Social engineering",
  "Denial of service",
  "Session hijacking",
  "Evading IDS, Firewalls, and HoneyPots",
  "Hacking Web servers",
  "Hacking web applications",
  "SQL injection",
  "Hacking Wireless Networks",
  "Hacking Mobile Platforms",
  "IoT and OT hacking",
  "Cloud Computing",
  "Cryptography",
];

export const TOTAL_DAYS = 30;
export const TOTAL_CHAPTERS = CHAPTER_NAMES.length;

export const SLOTS = [
  { time: '9:00 AM - 12:00 PM', label: 'Slot 1: New Material / In-Depth Study', color: 'bg-cyan-100/50', borderColor: 'border-cyan-200' },
  { time: '2:00 PM - 5:00 PM', label: 'Slot 2: Practice / Problem Solving', color: 'bg-teal-100/50', borderColor: 'border-teal-200' },
  { time: '7:00 PM - 10:00 PM', label: 'Slot 3: Active Recall / Review', color: 'bg-emerald-100/50', borderColor: 'border-emerald-200' },
  { time: '10:00 PM - 1:00 AM', label: 'Slot 4: Buffer / Alternate Subject', color: 'bg-slate-100/50', borderColor: 'border-slate-200' }
];

export function getActivityText(day: number, slotIndex: number): string {
    const currentChapterName = CHAPTER_NAMES[day - 1];

    if (day <= TOTAL_CHAPTERS) {
        // Days 1-20: New Chapter Study
        switch (slotIndex) {
            case 0: return `Study: ${currentChapterName} (New concepts)`;
            case 1: return `Practice: ${currentChapterName} (Hands-on, Labs, Summaries)`;
            case 2: return `Recall: Test yourself on ${currentChapterName}`;
            case 3: return 'Buffer: Catch up or take a break!';
            default: return '';
        }
    } else {
        // Review days (21-30)
        let reviewBlock: {start: number, end: number} | null = null;
        if (day >= 21 && day <= 22) reviewBlock = { start: 0, end: 4 };   // Ch 1-5
        else if (day >= 23 && day <= 24) reviewBlock = { start: 5, end: 9 };   // Ch 6-10
        else if (day >= 25 && day <= 26) reviewBlock = { start: 10, end: 14 }; // Ch 11-15
        else if (day >= 27 && day <= 28) reviewBlock = { start: 15, end: 19 }; // Ch 16-20
        
        if (reviewBlock) {
            const startTitle = CHAPTER_NAMES[reviewBlock.start].split(" ")[0];
            const endTitle = CHAPTER_NAMES[reviewBlock.end].split(" ")[0];
            switch (slotIndex) {
                case 0: return `Deep Review: Chapters ${reviewBlock.start + 1}-${reviewBlock.start + 3}`;
                case 1: return `Deep Review: Chapters ${reviewBlock.start + 4}-${reviewBlock.end + 1}`;
                case 2: return `Practice Quizzes on Block: ${startTitle} to ${endTitle}`;
                case 3: return 'Buffer: Reread notes or rest.';
                default: return '';
            }
        } else {
            // Final Prep Days (29, 30)
            switch (slotIndex) {
                case 0: return `FINAL: Comprehensive Mock Exam / Practice Test`;
                case 1: return `FINAL: Quick Flashcard Review (All ${TOTAL_CHAPTERS} Topics)`;
                case 2: return `FINAL: Confidence Check - Review Weakest Topics`;
                case 3: return 'FINAL: Prepare for the next step / Rest.';
                default: return '';
            }
        }
    }
}
