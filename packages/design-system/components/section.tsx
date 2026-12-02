import { type ElementType, type ComponentProps } from 'react'

import { cn } from '@repo/lib/utils/class'

import { ArrowLink } from './arrow-link'
import { Slot } from './slot'
import { TextBalancer } from './text-balancer'
import { TextSlideUp } from './text-slide-up'

export interface SectionProps extends ComponentProps<'section'> {
	asChild?: boolean
	compact?: boolean
}

export function Section({
	className,
	asChild,
	compact,
	...props
}: SectionProps) {
	const Component = asChild ? Slot : 'section'

	return (
		<Component
			className={cn(
				'rounded-container container',
				compact ? 'py-casual' : 'py-distant md:py-strangers',
				className,
			)}
			{...props}
		/>
	)
}

export interface SectionHeaderTitleProps extends ComponentProps<'h2'> {
	as?: ElementType
}

export function SectionHeaderTitle({
	children,
	className,
	as: Component = 'h2',
	...props
}: SectionHeaderTitleProps) {
	if (!children || children === '') return null

	return (
		<Component
			className={cn(
				'text-foreground mb-friends font-title max-w-7xl text-4xl leading-[1.1] font-semibold tracking-tight lg:text-5xl',
				className,
			)}
			{...props}
		>
			<TextBalancer>{children}</TextBalancer>
		</Component>
	)
}

export type SectionHeaderSubtitleProps = ComponentProps<'div'>

export function SectionHeaderSubtitle({
	children,
	className,
	...props
}: SectionHeaderSubtitleProps) {
	if (!children || children === '') return null

	return (
		<div
			className={cn(
				'text-foreground-muted text-lg leading-relaxed text-pretty',
				className,
			)}
			{...props}
		>
			<TextBalancer>{children}</TextBalancer>
		</div>
	)
}

export function SectionHeaderLabel({
	children,
	className,
	...props
}: ComponentProps<'div'>) {
	if (!children) return null

	return (
		<div
			className={cn(
				'typography-body-small text-foreground-muted mb-best-friends font-medium tracking-wide uppercase',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}

export type SectionHeaderAlign = 'center' | 'start'

export interface SectionHeaderProps extends ComponentProps<'header'> {
	align?: SectionHeaderAlign
	cta?: {
		title: string
		url: string
		as?: ElementType
	}
	as?: ElementType
	eager?: boolean
	skipAnimation?: boolean
}

export function SectionHeader({
	children,
	className,
	align = 'center',
	cta,
	as,
	eager,
	skipAnimation,
	...props
}: SectionHeaderProps) {
	if (!children) return null

	const Element = as ?? 'header'
	const isCentered = align === 'center'

	const content = (
		<>
			{children}
			{cta?.url ? (
				<div
					className={cn(
						'mt-casual flex',
						isCentered ? 'justify-center' : 'justify-start',
					)}
				>
					<ArrowLink as={cta.as} href={cta.url} direction="right">
						{cta.title}
					</ArrowLink>
				</div>
			) : null}
		</>
	)

	return (
		<Element
			className={cn(
				'mb-acquaintances',
				isCentered && 'mx-auto max-w-3xl text-center',
				className,
			)}
			{...props}
		>
			{skipAnimation ? (
				content
			) : (
				<TextSlideUp eager={eager}>{content}</TextSlideUp>
			)}
		</Element>
	)
}
