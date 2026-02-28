import { useState } from "react";
import { GitPullRequest, Filter, ChevronDown, ChevronUp, Loader2, ExternalLink } from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import StatusBadge from "@/components/StatusBadge";
import PRProgressBar from "@/components/PRProgressBar";
import { usePullRequests } from "@/hooks/useGitHub";
import { timeAgo, GitHubPR } from "@/services/githubApi";

type FilterStatus = "all" | "open" | "merged" | "closed";

type PRStage = "open" | "in_review" | "approved" | "merged";

function deriveStage(pr: GitHubPR): PRStage {
  if (pr.prStatus === "merged") return "merged";
  if (pr.prStatus === "open") return "in_review";
  return "open";
}

const SkeletonRow = () => (
  <tr>
    <td className="p-4">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded bg-secondary animate-pulse shrink-0" />
        <div className="w-48 h-3 rounded bg-secondary animate-pulse" />
      </div>
    </td>
    <td className="p-4"><div className="w-28 h-3 rounded bg-secondary animate-pulse" /></td>
    <td className="p-4"><div className="w-16 h-5 rounded bg-secondary animate-pulse" /></td>
    <td className="p-4"><div className="w-12 h-3 rounded bg-secondary animate-pulse" /></td>
    <td className="p-4" />
    <td className="p-4" />
  </tr>
);

const PullRequests = () => {
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { data: prs, isLoading, isError } = usePullRequests();

  const filtered =
    filter === "all"
      ? (prs ?? [])
      : (prs ?? []).filter((pr) => pr.prStatus === filter);

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pull Requests</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track and manage your contributions
            {prs && ` · ${prs.length} total`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isLoading && <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />}
          <Filter className="w-4 h-4 text-muted-foreground" />
          {(["all", "open", "merged", "closed"] as FilterStatus[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {prs && f !== "all" && (
                <span className="ml-1 opacity-70">
                  ({(prs ?? []).filter((p) => p.prStatus === f).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card-solid overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left p-4 font-medium">PR Title</th>
                <th className="text-left p-4 font-medium">Repository</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Activity</th>
                <th className="text-left p-4 font-medium">Link</th>
                <th className="w-10" />
              </tr>
            </thead>
            <LayoutGroup>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                ) : isError ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-sm text-destructive">
                      Failed to load pull requests.
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-sm text-muted-foreground">
                      No pull requests found.
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence>
                    {filtered.map((pr) => (
                      <>
                        <motion.tr
                          key={pr.id}
                          layout
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2 }}
                          className="table-row-hover group"
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <GitPullRequest className="w-4 h-4 text-muted-foreground shrink-0" />
                              <span className="font-medium text-foreground line-clamp-1">
                                {pr.title}
                              </span>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-xs text-muted-foreground max-w-[160px] truncate">
                            {pr.repo}
                          </td>
                          <td className="p-4">
                            <StatusBadge status={pr.prStatus} />
                          </td>
                          <td className="p-4 text-muted-foreground text-xs">
                            {timeAgo(pr.updated_at)}
                          </td>
                          <td className="p-4">
                            <a
                              href={pr.html_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() =>
                                setExpandedId(expandedId === pr.id ? null : pr.id)
                              }
                              className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                              {expandedId === pr.id ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>
                          </td>
                        </motion.tr>

                        {expandedId === pr.id && (
                          <motion.tr
                            key={`detail-${pr.id}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-secondary/30"
                          >
                            <td colSpan={6} className="p-5">
                              <div className="max-w-md">
                                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                                  PR Progress
                                </p>
                                <PRProgressBar currentStage={deriveStage(pr)} />
                              </div>
                            </td>
                          </motion.tr>
                        )}
                      </>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </LayoutGroup>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PullRequests;
