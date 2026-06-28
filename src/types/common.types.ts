/** Reusable async slice shape — extend in feature-specific state types. */
export interface AsyncState {
  isLoading: boolean;
  error: string | null;
}

/** Generic option shape used in Select / Combobox components. */
export interface SelectOption<T = string> {
  label: string;
  value: T;
}
