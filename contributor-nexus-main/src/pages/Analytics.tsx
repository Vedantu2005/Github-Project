import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from "recharts";

const prTrend = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  prs: Math.floor(Math.random() * 8) + 1,
}));

const mergeData = [
  { name: "Merged", value: 47 },
  { name: "Open", value: 12 },
  { name: "Closed", value: 5 },
];

const activityData = [
  { week: "W1", commits: 23, reviews: 15, issues: 8 },
  { week: "W2", commits: 31, reviews: 22, issues: 5 },
  { week: "W3", commits: 18, reviews: 19, issues: 12 },
  { week: "W4", commits: 42, reviews: 28, issues: 7 },
];

const reviewTime = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  hours: Math.floor(Math.random() * 20) + 2,
}));

const COLORS = [
  "hsl(142 71% 45%)",
  "hsl(239 84% 67%)",
  "hsl(0 84% 60%)",
];

const chartTooltipStyle = {
  contentStyle: {
    background: "hsl(217 33% 17%)",
    border: "1px solid hsl(217 33% 25%)",
    borderRadius: "0.75rem",
    color: "hsl(210 40% 98%)",
    fontSize: "0.75rem",
  },
};

const Analytics = () => (
  <div className="space-y-6 max-w-7xl">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
      <p className="text-muted-foreground text-sm mt-1">Your contribution metrics and trends</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* PR Trend */}
      <div className="glass-card-solid p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">PR Trend (Last 30 Days)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={prTrend}>
            <defs>
              <linearGradient id="prGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(239 84% 67%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(239 84% 67%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
            <XAxis dataKey="day" tick={false} stroke="hsl(215 20% 40%)" />
            <YAxis stroke="hsl(215 20% 40%)" fontSize={12} />
            <Tooltip {...chartTooltipStyle} />
            <Area type="monotone" dataKey="prs" stroke="hsl(239 84% 67%)" fill="url(#prGradient)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Merge Rate */}
      <div className="glass-card-solid p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Merge Rate</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={mergeData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {mergeData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip {...chartTooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-4 mt-2">
          {mergeData.map((d, i) => (
            <div key={d.name} className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
              {d.name} ({d.value})
            </div>
          ))}
        </div>
      </div>

      {/* Activity */}
      <div className="glass-card-solid p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Contribution Activity</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
            <XAxis dataKey="week" stroke="hsl(215 20% 40%)" fontSize={12} />
            <YAxis stroke="hsl(215 20% 40%)" fontSize={12} />
            <Tooltip {...chartTooltipStyle} />
            <Bar dataKey="commits" fill="hsl(239 84% 67%)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="reviews" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="issues" fill="hsl(45 93% 47%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Review Response Time */}
      <div className="glass-card-solid p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Review Response Time (hrs)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={reviewTime}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
            <XAxis dataKey="day" tick={false} stroke="hsl(215 20% 40%)" />
            <YAxis stroke="hsl(215 20% 40%)" fontSize={12} />
            <Tooltip {...chartTooltipStyle} />
            <Line type="monotone" dataKey="hours" stroke="hsl(45 93% 47%)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default Analytics;
