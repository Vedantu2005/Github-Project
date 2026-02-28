import { motion } from "framer-motion";

type PRStage = "open" | "in_review" | "approved" | "merged";

interface PRProgressBarProps {
  currentStage: PRStage;
}

const stages: { key: PRStage; label: string }[] = [
  { key: "open", label: "Open" },
  { key: "in_review", label: "In Review" },
  { key: "approved", label: "Approved" },
  { key: "merged", label: "Merged" },
];

const stageIndex: Record<PRStage, number> = {
  open: 0,
  in_review: 1,
  approved: 2,
  merged: 3,
};

const PRProgressBar = ({ currentStage }: PRProgressBarProps) => {
  const activeIdx = stageIndex[currentStage];
  const progressPercent = (activeIdx / (stages.length - 1)) * 100;

  return (
    <div className="space-y-2">
      {/* Track */}
      <div className="relative h-1.5 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--success)))",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>

      {/* Stage dots & labels */}
      <div className="flex justify-between">
        {stages.map((stage, i) => {
          const reached = i <= activeIdx;
          const isCurrent = i === activeIdx;
          return (
            <div key={stage.key} className="flex flex-col items-center gap-1">
              <motion.div
                className={`w-3 h-3 rounded-full border-2 ${
                  reached
                    ? "border-primary bg-primary"
                    : "border-border bg-card"
                }`}
                animate={
                  isCurrent
                    ? {
                        boxShadow: [
                          "0 0 0 0 hsla(239,84%,67%,0.4)",
                          "0 0 0 6px hsla(239,84%,67%,0)",
                        ],
                      }
                    : {}
                }
                transition={
                  isCurrent
                    ? { duration: 1.5, repeat: Infinity, ease: "easeOut" }
                    : {}
                }
              />
              <span
                className={`text-[10px] font-medium ${
                  reached ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PRProgressBar;
