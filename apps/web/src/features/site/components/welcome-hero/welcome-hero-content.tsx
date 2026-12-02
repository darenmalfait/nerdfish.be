import { ArrowRightIcon } from 'lucide-react'

import { MagnetButton } from '@repo/design-system/components/magnet'
import { Logo } from '@repo/design-system/icons'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

export type WelcomeHeroContentProps = {
	title: string
	subtitle: string
	ctaLabel: string
	secondaryCtaLabel: string
	className?: string
}

const BARS = [
	{
		className: 'top-0 h-[35%] bg-accent animate-welcome-hero-slice-right',
	},
	{
		className:
			'top-[35%] h-[30%] bg-foreground animate-welcome-hero-slice-left animation-delay-100',
	},
	{
		className:
			'top-[65%] h-[35%] bg-accent animate-welcome-hero-slice-right animation-delay-200',
	},
] as const

function LogoWithBars() {
	return (
		<div className="relative w-full overflow-hidden">
			<div className="animate-welcome-hero-logo motion-reduce:animate-none">
				<Logo className="text-foreground h-auto w-full" aria-hidden />
			</div>

			{BARS.map((bar) => (
				<div
					key={bar.className}
					aria-hidden
					className={cn(
						'pointer-events-none absolute inset-x-0 z-10 w-full',
						bar.className,
					)}
				/>
			))}
		</div>
	)
}

export function WelcomeHeroContent({
	title,
	subtitle,
	ctaLabel,
	secondaryCtaLabel,
	className,
}: WelcomeHeroContentProps) {
	return (
		<div
			className={cn(
				'bg-background-muted px-friends py-acquaintances flex h-full w-full flex-1 flex-col items-center justify-center',
				className,
			)}
		>
			<div className="gap-acquaintances flex w-full max-w-7xl flex-col items-center text-center">
				<LogoWithBars />

				<h1 className="space-y-casual">
					<span className="typography-heading text-foreground mx-auto block max-w-4xl text-balance">
						{title}
					</span>
					<span className="typography-body-large text-foreground-muted block">
						{subtitle}
					</span>
				</h1>

				<div className="gap-best-friends flex flex-wrap justify-center">
					<MagnetButton
						variant="accent"
						size="lg"
						render={<Link href="/contact">{ctaLabel}</Link>}
					/>
					<MagnetButton
						variant="floating"
						size="lg"
						className="group"
						render={
							<Link href="/work">
								{secondaryCtaLabel}
								<ArrowRightIcon className="group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none" />
							</Link>
						}
					/>
				</div>
			</div>
		</div>
	)
}
