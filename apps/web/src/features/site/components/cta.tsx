import { cn } from '@repo/lib/utils/class'

import { HeroCTA } from './hero'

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
		<div className={cn('mx-auto max-w-3xl text-center', className)}>
			<h2 className="text-foreground text-4xl leading-[1.1] font-semibold tracking-tight text-balance lg:text-6xl">
				{title}
			</h2>
			<p className="mt-friends text-foreground-muted text-xl text-pretty lg:text-2xl">
				{subtitle}
			</p>

			{link?.href ? <HeroCTA href={link.href}>{link.label}</HeroCTA> : null}
		</div>
	)
}
