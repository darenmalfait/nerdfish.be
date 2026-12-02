import { type ReactNode } from 'react'

// CSS balancing instead of react-wrap-balancer: its inline <script> never runs
// when rendered on the client (drawers, client navigation) and makes React 19 warn.
export function TextBalancer({ children }: { children: ReactNode }) {
	return <span className="block text-balance">{children}</span>
}
