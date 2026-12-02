import { type ComponentProps, type ElementType, type ReactNode } from 'react'
import { ArrowRightIcon } from 'lucide-react'

import { MagnetButton } from '@repo/design-system/components/magnet'
import {
	Section,
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

export function HeroSubtitle({
	children,
	className,
}: {
	children?: ReactNode
	className?: string
}) {
	if (!children) return null

	return (
		<SectionHeaderSubtitle
			className={cn(
				'[&_strong]:text-foreground mx-auto max-w-2xl text-xl lg:text-2xl [&_strong]:font-semibold',
				className,
			)}
		>
			{children}
		</SectionHeaderSubtitle>
	)
}

export function HeroTitle({
	title,
	as,
	className,
	...props
}: ComponentProps<'h1'> & {
	as?: ElementType
}) {
	if (!title) return null

	return (
		<SectionHeaderTitle
			{...props}
			as={as ?? 'h1'}
			className={cn('text-5xl lg:text-7xl', className)}
		>
			{title}
		</SectionHeaderTitle>
	)
}

export function HeroCTA({
	children,
	className,
	...props
}: ComponentProps<typeof Link>) {
	return (
		<MagnetButton
			size="lg"
			className="mt-casual group rounded-full"
			render={
				<Link {...props} className={cn('flex items-center', className)}>
					{children}
					<ArrowRightIcon className="ml-best-friends group-hover:translate-x-bff size-4 transition-transform motion-reduce:transition-none" />
				</Link>
			}
		/>
	)
}

export interface HeroContentProps extends ComponentProps<'div'> {
	children?: ReactNode
}

export function HeroContent({
	children,
	className,
	...props
}: HeroContentProps) {
	if (!children) return null

	return (
		<SectionHeader eager className={cn('mb-0', className)} {...props}>
			{children}
		</SectionHeader>
	)
}

export type HeroProps = ComponentProps<'div'>

export function Hero({ children, className, ...props }: HeroProps) {
	return (
		<Section {...props}>
			<div className={cn('mx-auto max-w-4xl text-center', className)}>
				{children}
			</div>
		</Section>
	)
}
