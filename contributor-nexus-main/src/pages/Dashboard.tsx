import {
  GitPullRequest,
  GitMerge,
  Clock,
  AlertCircle,
  CircleDot,
  Trophy,
  Loader2,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { useStats, usePullRequests } from "@/hooks/useGitHub";
import { timeAgo } from "@/services/githubApi";

// Loading skeleton row
const SkeletonRow = () => (
  <div className="flex items-center justify-between p-4">
    <div className="flex items-center gap-3">
      <div className="w-4 h-4 rounded bg-secondary animate-pulse" />
      <div className="space-y-1.5">
        <div className="w-48 h-3 rounded bg-secondary animate-pulse" />
        <div className="w-24 h-2.5 rounded bg-secondary animate-pulse" />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <div className="w-16 h-5 rounded bg-secondary animate-pulse" />
      <div className="w-10 h-3 rounded bg-secondary animate-pulse" />
    </div>
  </div>
);

const Dashboard = () => {
  const { stats, isLoading: statsLoading } = useStats();
  const { data: prs, isLoading: prsLoading, isError } = usePullRequests();

  const recentPRs = (prs ?? []).slice(0, 8);

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Your contribution overview
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Open PRs"
          value={statsLoading ? "…" : stats.openPRs}
          icon={GitPullRequest}
          color="primary"
        />
        <StatCard
          label="Merged PRs"
          value={statsLoading ? "…" : stats.mergedPRs}
          icon={GitMerge}
          color="success"
        />
        <StatCard
          label="Closed PRs"
          value={statsLoading ? "…" : stats.closedPRs}
          icon={Clock}
          color="warning"
        />
        <StatCard
          label="Total PRs"
          value={statsLoading ? "…" : stats.totalPRs}
          icon={AlertCircle}
          color="destructive"
        />
        <StatCard
          label="Open Issues"
          value={statsLoading ? "…" : stats.openIssues}
          icon={CircleDot}
          color="muted"
        />
        <StatCard
          label="Contrib. Score"
          value={statsLoading ? "…" : stats.score}
          icon={Trophy}
          color="primary"
        />
      </div>

      {/* Recent PRs */}
      <div className="glass-card-solid overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Recent Pull Requests
          </h2>
          {prsLoading && (
            <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
          )}
        </div>
        <div className="divide-y divide-border">
          {prsLoading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : isError ? (
            <div className="p-6 text-center text-sm text-destructive">
              Failed to load pull requests.
            </div>
          ) : recentPRs.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              No pull requests found.
            </div>
          ) : (
            recentPRs.map((pr) => (
              <a
                key={pr.id}
                href={pr.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 table-row-hover"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GitPullRequest className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {pr.title}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {pr.repo}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={pr.prStatus} />
                  <span className="text-xs text-muted-foreground w-16 text-right">
                    {timeAgo(pr.updated_at)}
                  </span>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
