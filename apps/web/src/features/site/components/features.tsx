import { type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

import { getTranslations } from '@repo/i18n/server'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

const CARD_CLASS_NAME =
	'bg-background-muted rounded-container p-casual gap-casual flex h-full flex-col'

export interface FeatureProps {
	title?: string
	description?: string
	/** Caller-supplied icon — keeps Lucide out of this module's graph */
	icon?: ReactNode
	href?: string
}

function FeatureReadMore({ label }: { label: string }) {
	return (
		<span
			aria-hidden
			className="text-foreground mt-auto inline-flex items-center font-medium"
		>
			{label}
			<ArrowRight className="ml-best-friends text-accent group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none" />
		</span>
	)
}

function FeatureContent({
	icon,
	title,
	description,
	children,
}: Omit<FeatureProps, 'href'> & { children?: ReactNode }) {
	return (
		<>
			<div className="gap-friends flex items-center">
				{icon ? (
					<div
						className="text-foreground shrink-0 [&>svg]:size-8 [&>svg]:stroke-[1.5]"
						aria-hidden
					>
						{icon}
					</div>
				) : null}
				<h3 className="text-foreground text-lg font-semibold">{title}</h3>
			</div>
			<p className="text-foreground-muted">{description}</p>
			{children}
		</>
	)
}

export interface FeaturesProps {
	items: FeatureProps[]
	layout?: {
		maxCols?: '2' | '3' | '4'
	}
}

export async function Features({ items, layout }: FeaturesProps) {
	const t = await getTranslations('features')
	const maxCols = layout?.maxCols ?? '4'

	return (
		<ul
			className={cn('gap-friends grid grid-cols-1 sm:grid-cols-2', {
				'lg:grid-cols-3': maxCols === '3',
				'lg:grid-cols-4': maxCols === '4',
			})}
		>
			{items.map(({ href, ...item }, i) => {
				const title = item.title ?? ''

				return (
					<li
						key={title}
						style={{ animationDelay: `${i * 0.2}s` }}
						className="animate-slide-left-in motion-reduce:animate-none"
					>
						{href ? (
							<Link
								href={href}
								aria-label={t('readMoreAbout', { subject: title })}
								className={cn(
									CARD_CLASS_NAME,
									'group hover:bg-state-hover focus-visible:ring-ring transition-colors outline-none focus-visible:ring-[3px]',
								)}
							>
								<FeatureContent {...item}>
									<FeatureReadMore label={t('readMore')} />
								</FeatureContent>
							</Link>
						) : (
							<div className={CARD_CLASS_NAME}>
								<FeatureContent {...item} />
							</div>
						)}
					</li>
				)
			})}
		</ul>
	)
}
