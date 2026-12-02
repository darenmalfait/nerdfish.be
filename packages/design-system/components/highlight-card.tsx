'use client'

import { type ElementType, type ReactNode, type ComponentProps } from 'react'
import { Button } from '@nerdfish/react/button'
import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@repo/lib/utils/class'

export interface HighlightCardImageProps extends ComponentProps<'div'> {
	src?: string | null
	alt?: string
	base64Placeholder?: string
}

export function HighlightCardImage({
	src,
	alt,
	className,
	base64Placeholder,
	...props
}: HighlightCardImageProps) {
	if (!src) return null

	return (
		<div
			{...props}
			className={cn(
				'rounded-container shadow-floating pointer-events-none relative aspect-4/3 w-full overflow-hidden lg:order-first lg:col-span-6',
				className,
			)}
		>
			{src ? (
				<Image
					className="absolute inset-0 size-full object-cover"
					src={src}
					width={720}
					height={540}
					alt={alt ?? ''}
					placeholder={base64Placeholder ? 'blur' : undefined}
					blurDataURL={base64Placeholder}
				/>
			) : null}
		</div>
	)
}

export type HighlightCardContentProps = ComponentProps<'div'>

export function HighlightCardContent({
	children,
	className,
	...props
}: HighlightCardContentProps) {
	if (!children) return null

	return (
		<div {...props} className={cn('flex flex-col lg:col-span-6', className)}>
			{children}
		</div>
	)
}

export type HighlightCardTitleProps = ComponentProps<'h2'>

export function HighlightCardTitle({
	className,
	children,
	...props
}: HighlightCardTitleProps) {
	if (!children) return null

	return (
		<h2
			// One step below SplitTitle: this heads a card in a list, not a page section
			className={cn(
				'text-foreground mt-0 text-3xl leading-[1.1] font-semibold tracking-tight text-balance lg:text-4xl',
				className,
			)}
			{...props}
		>
			{children}
		</h2>
	)
}

export type HighlightCardSubtitleProps = ComponentProps<'div'>

export function HighlightCardSubtitle({
	children,
	className,
	...props
}: HighlightCardSubtitleProps) {
	if (!children) return null

	return (
		<div
			{...props}
			className={cn(
				'typography-title mt-friends text-foreground line-clamp-2',
				className,
			)}
		/>
	)
}

export type HighlightCardCategoryProps = ComponentProps<'div'> & {
	value?: string | null
}

export function HighlightCardCategory({
	value,
	className,
	...props
}: HighlightCardCategoryProps) {
	if (!value) return null

	return (
		<div
			{...props}
			className={cn(
				'typography-body-small text-foreground-muted mb-best-friends leading-none font-medium tracking-wide uppercase',
				className,
			)}
		>
			{value}
		</div>
	)
}

export type HighlightCardDescriptionProps = ComponentProps<'p'>

export function HighlightCardDescription({
	children,
	className,
	...props
}: HighlightCardDescriptionProps) {
	if (!children) return null

	return (
		<p
			{...props}
			className={cn(
				'mt-friends text-foreground-muted line-clamp-3 text-base leading-relaxed lg:text-lg',
				className,
			)}
		>
			{children}
		</p>
	)
}

export interface HighlightCardCTAProps extends Omit<
	ComponentProps<typeof Link>,
	'as'
> {
	href: string
	children: ReactNode
	as?: ElementType
}

export function HighlightCardCTA({
	href,
	children,
	className,
	as,
	...props
}: HighlightCardCTAProps) {
	if (!children || !href) return null

	const LinkElement = as ?? Link

	return (
		<div
			className={cn('mt-proximity-2 flex items-end justify-start', className)}
		>
			<Button
				variant="floating"
				size="lg"
				className="group rounded-full"
				render={
					<LinkElement href={href} {...props}>
						{children}{' '}
						<span>
							<ArrowRightIcon className="ml-best-friends group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none" />
						</span>
					</LinkElement>
				}
			/>
		</div>
	)
}

export type HighlightCardProps = ComponentProps<'div'>

export function HighlightCard({
	children,
	className,
	...props
}: HighlightCardProps) {
	return (
		<div
			className={cn(
				'rounded-page bg-background-muted shadow-floating p-casual gap-proximity-3 lg:p-proximity-3 grid w-full max-w-full items-start lg:grid-cols-12',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}
