import { type ComponentProps, type ElementType, type ReactNode } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'

import { MagnetButton } from '@repo/design-system/components/magnet'
import {
	Section,
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { cn } from '@repo/lib/utils/class'
import { capitalize } from '@repo/lib/utils/string'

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
				'typography mt-friends text-xl font-semibold lg:text-3xl [&_strong]:font-black',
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
			className={cn('text-4xl font-bold lg:text-6xl', className)}
		>
			{capitalize(title)}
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
			size="xl"
			className="mt-acquaintances group"
			render={
				<Link {...props} className={cn('flex items-center', className)}>
					{children}
					<ArrowRightIcon className="ml-best-friends group-hover:translate-x-bff size-6 transition-transform motion-reduce:transition-none" />
				</Link>
			}
		/>
	)
}

export type HeroImageProps = ComponentProps<typeof Image>

export function HeroImage({ src, className, ...props }: HeroImageProps) {
	if (!src) return null

	return (
		<div
			className={cn(
				'motion-preset-shrink motion-preset-focus mb-friends z-30 w-auto max-w-[50%] flex-none md:mb-0',
				'rounded-base -bottom-2/3 mt-12 max-w-full md:absolute md:right-0 md:mt-0 md:max-w-[60%] lg:-bottom-1/2',
			)}
		>
			<Image
				width={700}
				height={700}
				loading="eager"
				{...props}
				// sticker effect
				className={cn(
					'filter-[drop-shadow(0px_0px_2px_#fff)] dark:filter-[drop-shadow(0px_0px_2px_#000)]',
					className,
				)}
				src={src}
			/>
		</div>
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
		<SectionHeader eager align="start" className={className} {...props}>
			{children}
		</SectionHeader>
	)
}

export type HeroProps = ComponentProps<'div'>

export function Hero({ children, className, ...props }: HeroProps) {
	return (
		<Section className={cn('group/section relative', className)} {...props}>
			<div className="relative mx-auto px-0">{children}</div>
		</Section>
	)
}
