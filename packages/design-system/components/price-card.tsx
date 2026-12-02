'use client'

import {
	type ComponentProps,
	createContext,
	type ElementType,
	use,
	useMemo,
} from 'react'
import { Button } from '@nerdfish/react/button'
import { CheckIcon } from 'lucide-react'
import Link from 'next/link'

import { cn } from '@repo/lib/utils/class'

export type PriceCardVariant = 'default' | 'featured'

interface PriceCardContextProps {
	variant: PriceCardVariant
	price?: string
}

const PriceCardContext = createContext<PriceCardContextProps | null>(null)
PriceCardContext.displayName = 'PriceCardContext'

function usePriceCard(): PriceCardContextProps {
	const context = use(PriceCardContext)

	if (!context) {
		throw new Error('PriceCard parts must be rendered inside <PriceCard>')
	}

	return context
}

export type PriceCardHeaderProps = ComponentProps<'div'>

export function PriceCardHeader({
	children,
	className,
	...props
}: PriceCardHeaderProps) {
	return (
		<div className={cn('gap-best-friends flex flex-col', className)} {...props}>
			{children}
		</div>
	)
}

export type PriceCardTitleProps = ComponentProps<'h3'>

export function PriceCardTitle({
	children,
	className,
	...props
}: PriceCardTitleProps) {
	if (!children) return null

	return (
		<h3
			className={cn(
				'text-2xl font-semibold tracking-tight lg:text-3xl',
				className,
			)}
			{...props}
		>
			{children}
		</h3>
	)
}

export type PriceCardDescriptionProps = ComponentProps<'p'>

export function PriceCardDescription({
	children,
	className,
	...props
}: PriceCardDescriptionProps) {
	const { variant } = usePriceCard()
	if (!children) return null

	return (
		<p
			className={cn(
				'leading-relaxed text-pretty',
				variant === 'featured' ? 'text-on-inverse/70' : 'text-foreground-muted',
				className,
			)}
			{...props}
		>
			{children}
		</p>
	)
}

export type PriceCardFeaturesProps = ComponentProps<'ul'>

export function PriceCardFeatures({
	children,
	className,
	...props
}: PriceCardFeaturesProps) {
	return (
		<ul
			className={cn('gap-best-friends mt-friends flex flex-col', className)}
			{...props}
		>
			{children}
		</ul>
	)
}

export type PriceCardFeatureProps = ComponentProps<'li'>

export function PriceCardFeature({
	children,
	className,
	...props
}: PriceCardFeatureProps) {
	return (
		<li
			className={cn('gap-best-friends flex items-start', className)}
			{...props}
		>
			<CheckIcon aria-hidden className="text-success mt-1 size-4 shrink-0" />
			<span>{children}</span>
		</li>
	)
}

export type PriceCardPriceProps = ComponentProps<'p'>

export function PriceCardPrice({ className, ...props }: PriceCardPriceProps) {
	const { price } = usePriceCard()

	if (!price) return null

	return (
		<p
			className={cn('text-4xl font-semibold tracking-tight', className)}
			{...props}
		>
			{price}
		</p>
	)
}

export type PriceCardActionProps = ComponentProps<typeof Link> & {
	as?: ElementType
}

export function PriceCardAction({
	children,
	href,
	as,
	...props
}: PriceCardActionProps) {
	const { variant } = usePriceCard()

	const LinkElement = as ?? Link

	return (
		<div className="pt-casual mt-auto">
			<Button
				size="lg"
				className="rounded-full"
				variant={variant === 'featured' ? 'floating' : 'default'}
				render={
					<LinkElement href={href} {...props}>
						{children}
					</LinkElement>
				}
			/>
		</div>
	)
}

export interface PriceCardProps extends ComponentProps<'div'> {
	variant?: PriceCardVariant
	price?: string
}

export function PriceCard({
	children,
	variant = 'default',
	price,
	className,
	...props
}: PriceCardProps) {
	return (
		<PriceCardContext
			value={useMemo(() => ({ variant, price }), [variant, price])}
		>
			<div
				className={cn(
					'rounded-container p-proximity-2 flex h-full flex-col',
					variant === 'featured'
						? 'bg-inverse text-on-inverse shadow-floating'
						: 'bg-background-muted text-foreground',
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</PriceCardContext>
	)
}
