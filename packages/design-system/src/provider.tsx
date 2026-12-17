import type { ReactNode } from "react";

/** Wraps the app in what the design system's components need. The placeholder package has none. */
export function DesignSystemProvider({ children }: { children: ReactNode }) {
	return children;
}
