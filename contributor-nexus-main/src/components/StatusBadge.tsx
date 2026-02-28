import { motion, AnimatePresence } from "framer-motion";

interface StatusBadgeProps {
  status: "open" | "merged" | "closed" | "approved" | "changes_requested" | "pending" | "low" | "medium" | "high";
}

const styles: Record<string, string> = {
  open: "bg-primary/10 text-primary",
  merged: "bg-success/10 text-success",
  closed: "bg-destructive/10 text-destructive",
  approved: "bg-success/10 text-success",
  changes_requested: "bg-warning/10 text-warning",
  pending: "bg-muted text-muted-foreground",
  low: "bg-success/10 text-success",
  medium: "bg-warning/10 text-warning",
  high: "bg-destructive/10 text-destructive",
};

const dotColors: Record<string, string> = {
  open: "bg-primary",
  merged: "bg-success",
  closed: "bg-destructive",
  approved: "bg-success",
  changes_requested: "bg-warning",
  pending: "bg-muted-foreground",
  low: "bg-success",
  medium: "bg-warning",
  high: "bg-destructive",
};

const labels: Record<string, string> = {
  open: "Open",
  merged: "Merged",
  closed: "Closed",
  approved: "Approved",
  changes_requested: "Changes Req.",
  pending: "Pending",
  low: "Low",
  medium: "Medium",
  high: "High",
};

const StatusBadge = ({ status }: StatusBadgeProps) => (
  <AnimatePresence mode="wait">
    <motion.span
      key={status}
      initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium ${styles[status]}`}
    >
      <motion.span
        className={`w-1.5 h-1.5 rounded-full ${dotColors[status]}`}
        animate={
          status === "open" || status === "pending"
            ? { opacity: [1, 0.4, 1] }
            : {}
        }
        transition={
          status === "open" || status === "pending"
            ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
            : {}
        }
      />
      {labels[status]}
    </motion.span>
  </AnimatePresence>
);

export default StatusBadge;
