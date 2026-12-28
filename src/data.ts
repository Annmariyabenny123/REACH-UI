export type Priority = "Critical" | "High" | "Medium" | "Low";

export interface Incident {
  id: string;
  title: string;
  location: string;
  type: string;
  priority: Priority;
  status: "New" | "In Progress" | "Resolved" | "Awaiting verification";
  time: string;
  people: number;
  contact: string;
}

export const incidents: Incident[] = [
  { id: "INC-2841", title: "Building collapse", location: "Riverside Ward 4", type: "Structural collapse", priority: "Critical", status: "In Progress", time: "4 min ago", people: 12, contact: "+91 98765 10421" },
  { id: "INC-2839", title: "Flooded residential area", location: "Lakeview Colony", type: "Flood", priority: "High", status: "New", time: "11 min ago", people: 8, contact: "+91 98432 45018" },
  { id: "INC-2837", title: "Medical assistance required", location: "East Market", type: "Medical", priority: "High", status: "In Progress", time: "18 min ago", people: 3, contact: "+91 98901 22341" },
  { id: "INC-2832", title: "Power outage at shelter", location: "Civic Hall Shelter", type: "Infrastructure", priority: "Medium", status: "Awaiting verification", time: "32 min ago", people: 45, contact: "+91 98211 77190" },
  { id: "INC-2828", title: "Missing family member", location: "North Gate", type: "Missing person", priority: "Medium", status: "New", time: "46 min ago", people: 1, contact: "+91 98113 80448" },
  { id: "INC-2824", title: "Road access blocked", location: "Highway 21", type: "Access", priority: "Low", status: "Resolved", time: "1 hr ago", people: 0, contact: "+91 98001 11755" }
];

export const priorityColors: Record<Priority, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-green-100 text-green-700"
};

export const statusColors: Record<string, string> = {
  New: "bg-red-100 text-red-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
  "Awaiting verification": "bg-yellow-100 text-yellow-700"
};

export const chartData = [
  { name: "Mon", incidents: 18, resolved: 12 },
  { name: "Tue", incidents: 24, resolved: 18 },
  { name: "Wed", incidents: 19, resolved: 16 },
  { name: "Thu", incidents: 31, resolved: 22 },
  { name: "Fri", incidents: 27, resolved: 23 },
  { name: "Sat", incidents: 36, resolved: 29 },
  { name: "Sun", incidents: 28, resolved: 25 }
];
