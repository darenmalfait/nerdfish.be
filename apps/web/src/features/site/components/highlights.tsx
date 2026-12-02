import { type ComponentProps } from 'react'

import { type Article } from '@repo/design-system/components/article-overview'
import { getCategoryBackground } from '@repo/design-system/components/category-indicator'
import {
	HighlightCard,
	HighlightCardCTA,
	HighlightCardCategory,
	HighlightCardContent,
	HighlightCardDescription,
	HighlightCardImage,
	HighlightCardTitle,
} from '@repo/design-system/components/highlight-card'
import { getTranslations } from '@repo/i18n/server'

import { Link } from '~/components/link'

export interface HighlightsProps extends ComponentProps<'div'> {
	items: Article[]
}

export async function Highlights(props: HighlightsProps) {
	const { items } = props
	const t = await getTranslations('global')

	return (
		<div className="gap-acquaintances flex flex-col">
			{items.map((item) => {
				const { id, title, category, description, image, href } = item

				return (
					<HighlightCard
						key={title}
						// Expertise items share one category label, so tint by topic id instead
						className={getCategoryBackground(id)}
					>
						<HighlightCardContent>
							<HighlightCardCategory value={category} />
							<HighlightCardTitle>{title}</HighlightCardTitle>
							<HighlightCardDescription>{description}</HighlightCardDescription>
							{href ? (
								<HighlightCardCTA
									as={Link}
									href={href}
									aria-label={t('readMoreAbout', { topic: title })}
								>
									{t('discover', { topic: title })}
								</HighlightCardCTA>
							) : null}
						</HighlightCardContent>
						<HighlightCardImage src={image?.src} alt={image?.alt} />
					</HighlightCard>
				)
			})}
		</div>
	)
}
