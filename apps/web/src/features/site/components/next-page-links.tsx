import { ArrowRightIcon } from 'lucide-react'

import { Link } from '~/components/link'

export interface NextPageLink {
	href: string
	title: string
	description: string
}

export interface NextPageLinksProps {
	label: string
	links: NextPageLink[]
	className?: string
}

export function NextPageLinks({ label, links, className }: NextPageLinksProps) {
	return (
		<nav aria-label={label} className={className}>
			<ul className="gap-friends grid text-left sm:grid-cols-3">
				{links.map((link) => (
					<li key={link.href}>
						<Link
							href={link.href}
							className="group rounded-container bg-background-muted p-casual hover:bg-state-hover focus-visible:ring-ring flex h-full flex-col transition-colors outline-none focus-visible:ring-2"
						>
							<span className="text-foreground gap-best-friends flex items-center font-semibold">
								{link.title}
								<ArrowRightIcon
									aria-hidden
									className="group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none"
								/>
							</span>
							<span className="mt-bff text-foreground-muted text-sm">
								{link.description}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	)
}
