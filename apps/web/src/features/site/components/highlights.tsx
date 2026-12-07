import { type ComponentProps } from 'react'

import { type Article } from '@repo/design-system/components/article-overview'
import { getCategoryBackground } from '@repo/design-system/components/category-indicator'
import {
	HighlightCard,
	HighlightCardCTA,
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
				const { id, title, description, image, href } = item

				return (
					<HighlightCard
						key={title}
						// Expertise items have no category to tint by, so use the topic id
						className={getCategoryBackground(id)}
					>
						<HighlightCardContent>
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
