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
				'typography-heading-sm mb-friends font-title max-w-7xl leading-[1.1]',
				className,
			)}
			{...props}
		>
			<TextBalancer>{children}</TextBalancer>
		</Component>
	)
}

export interface SectionHeaderSubtitleProps extends ComponentProps<'h2'> {
	as?: ElementType
}

export function SectionHeaderSubtitle({
	children,
	className,
	...props
}: SectionHeaderSubtitleProps) {
	if (!children || children === '') return null

	return (
		<div
			className={cn('text-foreground-muted typography-title', className)}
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
			className={cn('border-border mb-casual flex border-b', className)}
			{...props}
		>
			<span className="border-border gap-best-friends px-best-friends py-bff text-foreground flex items-center border border-b-0 font-mono text-xs tracking-wide uppercase">
				<span aria-hidden className="bg-accent size-1.5 rounded-full" />
				{children}
			</span>
		</div>
	)
}

export interface SectionHeaderProps extends ComponentProps<'header'> {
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
	cta,
	as,
	eager,
	skipAnimation,
	...props
}: SectionHeaderProps) {
	if (!children) return null

	const Element = as ?? 'header'

	if (skipAnimation) {
		return (
			<Element className={cn('mb-acquaintances', className)} {...props}>
				{children}
				{cta?.url ? (
					<div className="mt-casual flex justify-start">
						<ArrowLink as={cta.as} href={cta.url} direction="right">
							{cta.title}
						</ArrowLink>
					</div>
				) : null}
			</Element>
		)
	}
	return (
		<Element className={cn('mb-acquaintances', className)} {...props}>
			<TextSlideUp eager={eager}>
				{children}
				{cta?.url ? (
					<div className="mt-casual flex justify-start">
						<ArrowLink as={cta.as} href={cta.url} direction="right">
							{cta.title}
						</ArrowLink>
					</div>
				) : null}
			</TextSlideUp>
		</Element>
	)
}
