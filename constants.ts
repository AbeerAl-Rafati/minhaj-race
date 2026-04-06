export interface Player {
  id: number;
  name: string;
  color: string;
  points: number;
}

export interface Criterion {
  id: string;
  label: string;
  value: number;
}

export interface SavedSession {
  id: string;
  date: string;
  results: { playerName: string; points: number }[];
  winner: string;
}

export const PLAYERS: Player[] = [
  { id: 1, name: "فاطمة", color: "#ef4444", points: 0 }, // Red
  { id: 2, name: "مفيد", color: "#3b82f6", points: 0 }, // Blue
  { id: 3, name: "تسبيح", color: "#10b981", points: 0 }, // Green
  { id: 4, name: "رؤى", color: "#f59e0b", points: 0 }, // Amber
  { id: 5, name: "عبير", color: "#8b5cf6", points: 0 }, // Purple
];

export const CRITERIA: Criterion[] = [
  { id: "crit1", label: "الالتزام بالوقت", value: 10 },
  { id: "crit2", label: "جودة العمل", value: 20 },
  { id: "crit3", label: "التعاون مع الفريق", value: 15 },
  { id: "crit4", label: "الإبداع والابتكار", value: 25 },
];

// Mock historical data for charts
export const MOCK_HISTORY = [
  { name: "فاطمة", month: 120, threeMonths: 360, sixMonths: 750, year: 1500 },
  { name: "مفيد", month: 150, threeMonths: 450, sixMonths: 820, year: 1650 },
  { name: "تسبيح", month: 90, threeMonths: 270, sixMonths: 680, year: 1400 },
  { name: "رؤى", month: 180, threeMonths: 540, sixMonths: 950, year: 1900 },
  { name: "عبير", month: 140, threeMonths: 420, sixMonths: 790, year: 1580 },
];
