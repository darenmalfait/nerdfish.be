'use client'

import { type ReactNode, useState } from 'react'
import { Button } from '@nerdfish/react/button'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'

import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'

export type TestimonialCard = {
	quote: string
	author?: {
		name: string
		company: string
	}
}

function Author({ author }: { author: TestimonialCard['author'] }) {
	if (!author?.name) return null

	return (
		<figcaption className="gap-friends order-first flex items-center md:order-none">
			{/* Short accent line before the name on desktop, as in Craft's quotes */}
			<span
				aria-hidden
				className="bg-border-strong w-acquaintances hidden h-px md:block"
			/>
			<span className="flex flex-col text-left md:text-right">
				<span className="text-foreground-muted">{author.name}</span>
				<span className="text-foreground-muted text-sm">{author.company}</span>
			</span>
			<span
				aria-hidden
				className="bg-warning-container text-foreground shadow-raised order-first flex size-12 shrink-0 items-center justify-center rounded-full font-semibold md:order-none"
			>
				{author.name.charAt(0)}
			</span>
		</figcaption>
	)
}

function TestimonialControls({
	onPrevious,
	onNext,
}: {
	onPrevious: () => void
	onNext: () => void
}) {
	const t = useTranslations('testimonials')

	return (
		<div className="gap-best-friends mt-friends flex justify-center md:justify-end">
			<Button
				variant="ghost"
				size="sm"
				icon
				className="rounded-full"
				aria-label={t('previous')}
				onClick={onPrevious}
			>
				<ArrowLeftIcon />
			</Button>
			<Button
				variant="ghost"
				size="sm"
				icon
				className="rounded-full"
				aria-label={t('next')}
				onClick={onNext}
			>
				<ArrowRightIcon />
			</Button>
		</div>
	)
}

export interface TestimonialsContentProps {
	testimonials: TestimonialCard[]
	layout?: {
		variant?: 'primary' | 'secondary'
	}
	children?: ReactNode
}

export function TestimonialsContent({
	layout,
	testimonials,
	children,
}: TestimonialsContentProps) {
	const [current, setCurrent] = useState(0)

	if (!testimonials.length) return children ?? null

	function handleShowPrevious() {
		setCurrent(
			(index) => (index - 1 + testimonials.length) % testimonials.length,
		)
	}

	function handleShowNext() {
		setCurrent((index) => (index + 1) % testimonials.length)
	}

	return (
		<div className="mx-auto max-w-5xl">
			{/* All quotes share one grid cell so the height never jumps between short and long quotes */}
			<div aria-live="polite" className="grid">
				{testimonials.map((testimonial, index) => {
					const isCurrent = index === current

					return (
						<figure
							key={testimonial.quote}
							aria-hidden={!isCurrent}
							className={cn(
								'gap-casual md:gap-acquaintances col-start-1 row-start-1 flex flex-col items-center text-center md:flex-row md:items-start md:justify-between md:text-left',
								isCurrent
									? 'animate-in fade-in duration-500 motion-reduce:animate-none'
									: 'invisible',
							)}
						>
							<blockquote
								className={cn(
									'text-foreground relative max-w-2xl font-serif leading-snug text-balance italic',
									// Hanging opening quote mark on desktop keeps the left text edge straight
									'md:before:pr-bff before:content-["“"] after:content-["”"] md:before:absolute md:before:right-full',
									layout?.variant === 'secondary'
										? 'text-xl lg:text-2xl'
										: 'text-2xl lg:text-3xl',
								)}
							>
								{testimonial.quote}
							</blockquote>
							<Author author={testimonial.author} />
						</figure>
					)
				})}
			</div>

			{testimonials.length > 1 ? (
				<TestimonialControls
					onPrevious={handleShowPrevious}
					onNext={handleShowNext}
				/>
			) : null}
		</div>
	)
}
