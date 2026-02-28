import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import {
    getAuthenticatedUser,
    getUserRepos,
    getUserPullRequests,
    getUserIssues,
} from "@/services/githubApi";

// ─── Current User ─────────────────────────────────────────────────────────────

export function useCurrentUser() {
    const { token } = useAuth();
    return useQuery({
        queryKey: ["github", "user", token],
        queryFn: () => getAuthenticatedUser(token!),
        enabled: !!token,
        staleTime: 5 * 60 * 1000,
    });
}

// ─── Repositories ─────────────────────────────────────────────────────────────

export function useRepositories() {
    const { token } = useAuth();
    return useQuery({
        queryKey: ["github", "repos", token],
        queryFn: () => getUserRepos(token!),
        enabled: !!token,
        staleTime: 5 * 60 * 1000,
    });
}

// ─── Pull Requests ────────────────────────────────────────────────────────────

export function usePullRequests() {
    const { token, user } = useAuth();
    return useQuery({
        queryKey: ["github", "prs", token, user?.login],
        queryFn: () => getUserPullRequests(token!, user!.login),
        enabled: !!token && !!user?.login,
        staleTime: 2 * 60 * 1000,
    });
}

// ─── Issues ───────────────────────────────────────────────────────────────────

export function useIssues() {
    const { token, user } = useAuth();
    return useQuery({
        queryKey: ["github", "issues", token, user?.login],
        queryFn: () => getUserIssues(token!, user!.login),
        enabled: !!token && !!user?.login,
        staleTime: 2 * 60 * 1000,
    });
}

// ─── Dashboard Stats (derived) ────────────────────────────────────────────────

export function useStats() {
    const prsQuery = usePullRequests();
    const issuesQuery = useIssues();

    const prs = prsQuery.data ?? [];
    const issues = issuesQuery.data ?? [];

    const openPRs = prs.filter((pr) => pr.prStatus === "open").length;
    const mergedPRs = prs.filter((pr) => pr.prStatus === "merged").length;
    const closedPRs = prs.filter((pr) => pr.prStatus === "closed").length;
    const openIssues = issues.filter((i) => i.state === "open").length;
    const closedIssues = issues.filter((i) => i.state === "closed").length;

    // Simple contribution score: merges * 3 + open * 1 + issues * 0.5
    const score = Math.min(100, Math.round(mergedPRs * 3 + openPRs + closedIssues * 0.5));

    return {
        isLoading: prsQuery.isLoading || issuesQuery.isLoading,
        isError: prsQuery.isError || issuesQuery.isError,
        stats: {
            openPRs,
            mergedPRs,
            closedPRs,
            openIssues,
            closedIssues,
            totalPRs: prs.length,
            score,
        },
    };
}
