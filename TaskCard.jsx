import { Link } from "react-router-dom";
import { format, isPast, isToday } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Calendar, Flag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const priorityConfig = {
  low:    { label: "Low",    class: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", class: "bg-primary/10 text-primary" },
  high:   { label: "High",   class: "bg-orange-100 text-orange-700" },
  urgent: { label: "Urgent", class: "bg-destructive/10 text-destructive" },
};

const statusConfig = {
  todo:        { label: "To Do",       class: "bg-muted text-muted-foreground" },
  in_progress: { label: "In Progress", class: "bg-primary/10 text-primary" },
  done:        { label: "Done",        class: "bg-emerald-100 text-emerald-700" },
};

const categoryConfig = {
  work:     "bg-blue-100 text-blue-700",
  personal: "bg-purple-100 text-purple-700",
  learning: "bg-amber-100 text-amber-700",
  health:   "bg-green-100 text-green-700",
  finance:  "bg-emerald-100 text-emerald-700",
  other:    "bg-gray-100 text-gray-700",
};

export default function TaskCard({ task, index = 0 }) {
  const priority   = priorityConfig[task.priority] || priorityConfig.medium;
  const status     = statusConfig[task.status]     || statusConfig.todo;
  const isOverdue  = task.due_date && isPast(new Date(task.due_date)) && task.status !== "done";
  const isDueToday = task.due_date && isToday(new Date(task.due_date));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
    >
      <Link to={`/tasks/${task.id}`}>
        <div className="group bg-card border border-border rounded-2xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className={cn("font-semibold text-sm leading-snug line-clamp-2",
              task.status === "done" && "line-through text-muted-foreground")}>
              {task.title}
            </h3>
            <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
          </div>

          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 mb-4">{task.description}</p>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className={cn("text-[11px] font-medium rounded-lg", status.class)}>
              {status.label}
            </Badge>
            <Badge variant="secondary" className={cn("text-[11px] font-medium rounded-lg", priority.class)}>
              <Flag className="w-3 h-3 mr-1" />{priority.label}
            </Badge>
            {task.category && (
              <Badge variant="secondary" className={cn("text-[11px] font-medium rounded-lg", categoryConfig[task.category])}>
                {task.category}
              </Badge>
            )}
          </div>

          {task.due_date && (
            <div className={cn("flex items-center gap-1.5 mt-3 text-xs",
              isOverdue ? "text-destructive" : isDueToday ? "text-orange-600" : "text-muted-foreground")}>
              <Calendar className="w-3.5 h-3.5" />
              {isOverdue ? "Overdue · " : isDueToday ? "Due today · " : ""}
              {format(new Date(task.due_date), "MMM d, yyyy")}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}