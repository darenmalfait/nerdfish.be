'use client'

import {
	PriceCard,
	PriceCardAction,
	PriceCardDescription,
	PriceCardFeature,
	PriceCardFeatures,
	PriceCardHeader,
	PriceCardPrice,
	PriceCardTitle,
} from '@repo/design-system/components/price-card'
import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

interface Price {
	title: string
	description: string
	price?: string
	isPopular?: boolean
	features?: string[]
	href?: string
	buttonText?: string
}

export interface PricingProps {
	plans: Price[]
}

export function Pricing(props: PricingProps) {
	const { plans } = props
	const t = useTranslations('global')

	if (!plans.length) return null

	return (
		<>
			<div
				className={cn('gap-casual grid grid-cols-1 md:grid-cols-2', {
					'lg:grid-cols-3': plans.length > 2,
				})}
			>
				{plans.map((item) => (
					<PriceCard
						key={item.title}
						variant={item.isPopular ? 'featured' : 'default'}
						price={item.price}
					>
						<PriceCardHeader>
							<PriceCardTitle>{item.title}</PriceCardTitle>
							<PriceCardPrice />
							<PriceCardDescription>{item.description}</PriceCardDescription>
						</PriceCardHeader>
						<PriceCardFeatures>
							{item.features?.map((feature) => (
								<PriceCardFeature key={feature}>{feature}</PriceCardFeature>
							))}
						</PriceCardFeatures>
						{item.href ? (
							<PriceCardAction as={Link} href={item.href}>
								{item.buttonText}
							</PriceCardAction>
						) : null}
					</PriceCard>
				))}
			</div>
			<p className="mt-casual text-foreground-muted text-center text-sm">
				{t('vat')}
			</p>
		</>
	)
}
