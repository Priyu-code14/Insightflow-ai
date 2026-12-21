// Sample data for layout only. Phase 4 replaces this with database rows.
export const monthly = [
  { month: "Jul", revenue: 42000, users: 820 },
  { month: "Aug", revenue: 45500, users: 910 },
  { month: "Sep", revenue: 44100, users: 980 },
  { month: "Oct", revenue: 51200, users: 1085 },
  { month: "Nov", revenue: 56800, users: 1190 },
  { month: "Dec", revenue: 61300, users: 1320 },
];
export const activities = ["Monthly report created", "Project “Mobile app” added", "Viewer role given to a teammate"];
export const members = [
  { name: "Sample Owner", role: "Owner" },
  { name: "Sample Analyst", role: "Analyst" },
  { name: "Sample Viewer", role: "Viewer" },
];

export function growthRate(current: number, previous: number): number | null {
  return previous === 0 ? null : ((current - previous) / previous) * 100;
}
