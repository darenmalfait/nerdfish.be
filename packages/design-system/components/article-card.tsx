import { type ComponentProps, type ReactNode } from 'react'
import { Skeleton } from '@nerdfish/react/skeleton'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@repo/lib/utils/class'

export interface ArticleCardImageProps {
	src?: string | null
	alt: string | null
	base64Placeholder?: string
	/** `framed` sets the image in a soft grey frame, so project screenshots read differently from blog photos */
	variant?: ArticleCardImageVariant
	className?: string
}

export type ArticleCardImageVariant = 'plain' | 'framed'

const IMAGE_VARIANT_CLASS_NAMES = {
	plain: { frame: 'rounded-container shadow-hairline', image: 'inset-0' },
	framed: { frame: 'rounded-page shadow-raised', image: 'inset-friends' },
} as const satisfies Record<
	ArticleCardImageVariant,
	{ frame: string; image: string }
>

export function ArticleCardImage({
	src,
	alt,
	base64Placeholder,
	variant = 'plain',
	className,
}: ArticleCardImageProps) {
	return (
		<div
			className={cn(
				'bg-background-muted ring-ring ring-offset-background group-hover:shadow-floating relative aspect-5/3 w-full overflow-hidden ring-offset-2 transition-shadow duration-300 group-focus-visible:ring-2 motion-reduce:transition-none',
				IMAGE_VARIANT_CLASS_NAMES[variant].frame,
				className,
			)}
		>
			<div className={cn('absolute', IMAGE_VARIANT_CLASS_NAMES[variant].image)}>
				<Skeleton className="rounded-container absolute inset-0 size-full" />

				{src ? (
					<Image
						className="rounded-container absolute inset-0 size-full object-cover"
						src={src}
						width={640}
						height={384}
						alt={alt ?? ''}
						placeholder={base64Placeholder ? 'blur' : undefined}
						blurDataURL={base64Placeholder}
					/>
				) : null}
			</div>
		</div>
	)
}

export interface ArticleCardContentProps extends ComponentProps<'div'> {
	children: ReactNode
}

export function ArticleCardContent({
	children,
	className,
	...props
}: ArticleCardContentProps) {
	return (
		<div {...props} className={cn('mt-casual', className)}>
			{children}
		</div>
	)
}

export interface ArticleCardTitleProps extends ComponentProps<'h3'> {
	as?: 'h2' | 'h3'
}

export function ArticleCardTitle({
	as: Heading = 'h3',
	children,
	className,
	...props
}: ArticleCardTitleProps) {
	return (
		<Heading
			{...props}
			className={cn(
				'text-foreground line-clamp-2 text-lg leading-snug font-medium',
				className,
			)}
		>
			{children}
		</Heading>
	)
}

export type ArticleCardDateProps = ComponentProps<'div'>

export function ArticleCardDate({
	children,
	className,
	...props
}: ArticleCardDateProps) {
	if (!children) return null

	return (
		<div
			{...props}
			className={cn('mb-best-friends text-foreground-muted text-sm', className)}
		>
			{children}
		</div>
	)
}

export type ArticleCardDescriptionProps = ComponentProps<'p'>

export function ArticleCardDescription({
	children,
	className,
	...props
}: ArticleCardDescriptionProps) {
	if (!children) return null

	return (
		<div
			{...props}
			className={cn(
				'text-foreground-muted line-clamp-2 leading-relaxed',
				className,
			)}
		>
			{children}
		</div>
	)
}

export interface ArticleCardProps extends ComponentProps<'article'> {
	href?: string
}

export function ArticleCard({
	href,
	children,
	className,
	...props
}: ArticleCardProps) {
	return (
		<article className={cn('group relative w-full', className)} {...props}>
			{href ? (
				<Link href={href} className="group block focus-visible:outline-none">
					{children}
				</Link>
			) : (
				children
			)}
		</article>
	)
}
