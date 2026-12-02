import { ArrowRightIcon } from 'lucide-react'

import { MagnetButton } from '@repo/design-system/components/magnet'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

export interface CtaProps {
	title: string
	subtitle: string
	link?: {
		href: string
		label: string
	}
	className?: string
}

export function Cta({ title, subtitle, link, className }: CtaProps) {
	return (
		<div
			className={cn(
				'rounded-page bg-info-container shadow-floating p-casual gap-proximity-2 lg:p-proximity-3 flex flex-col md:flex-row md:items-center md:justify-between',
				className,
			)}
		>
			<div className="space-y-friends">
				<h2 className="text-foreground text-4xl leading-[1.1] font-semibold tracking-tight text-balance lg:text-5xl">
					{title}
				</h2>
				<p className="text-foreground-muted text-xl text-pretty lg:text-2xl">
					{subtitle}
				</p>
			</div>

			{link?.href ? (
				<div className="shrink-0">
					<MagnetButton
						size="lg"
						className="group rounded-full"
						render={
							<Link href={link.href}>
								{link.label}
								<ArrowRightIcon className="ml-best-friends group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none" />
							</Link>
						}
					/>
				</div>
			) : null}
		</div>
	)
}
