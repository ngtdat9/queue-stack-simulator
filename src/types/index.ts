export interface Cell {
  id: string;
  value: number | null;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "solid" | "outline";
  disabled?: boolean;
}

export interface InputProps {
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}

export interface LabelProps {
  children: React.ReactNode;
}

export interface StackViewProps {
  cells: Cell[];
  topIndex: number;
}

export interface QueueViewProps {
  cells: Cell[];
  head: number;
  tail: number;
  length: number;
}

export interface ComplexityCardProps {
  title: string;
  items: { k: string; v: string }[];
}
