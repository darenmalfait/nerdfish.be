'use client'

import {
	type ComponentProps,
	lazy,
	type ReactNode,
	Suspense,
	useState,
} from 'react'
import { Button } from '@nerdfish/react/button'
import { Skeleton } from '@nerdfish/react/skeleton'
import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@repo/lib/utils/class'

const Cursor = lazy(() =>
	import('motion-cursor').then((mod) => ({ default: mod.Cursor })),
)

function ReadMoreCursor({
	active,
	readMoreLabel,
}: {
	active: boolean
	readMoreLabel: string
}) {
	if (!active) return null

	return (
		<Suspense fallback={null}>
			<Cursor className="group fixed z-50 bg-transparent!">
				<Button
					variant="default"
					render={
						<div className="flex items-center justify-center">
							<span className="mr-friends">{readMoreLabel}</span>
							<ArrowRightIcon className="size-6" />
						</div>
					}
					size="xl"
					className="bg-blurred! before:bg-inverse/90 text-on-inverse border-border border shadow-md before:absolute before:inset-0 before:-z-1 before:content-['']"
				/>
			</Cursor>
		</Suspense>
	)
}

export interface ArticleCardImageProps {
	src?: string | null
	alt: string | null
	readMoreLabel?: string
	base64Placeholder?: string
}

export function ArticleCardImage({
	src,
	alt,
	readMoreLabel,
	base64Placeholder,
}: ArticleCardImageProps) {
	const [isHovering, setIsHovering] = useState(false)

	return (
		<div
			onMouseLeave={() => setIsHovering(false)}
			onMouseEnter={() => setIsHovering(true)}
			className="rounded-container bg-background-muted shadow-hairline ring-ring ring-offset-background group-hover:shadow-floating relative aspect-5/3 w-full overflow-hidden ring-offset-2 transition-shadow duration-300 group-focus-visible:ring-2 motion-reduce:transition-none"
		>
			<div className="absolute inset-0">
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

			{readMoreLabel ? (
				<ReadMoreCursor active={isHovering} readMoreLabel={readMoreLabel} />
			) : null}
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

export type ArticleCardTitleProps = ComponentProps<'h3'>

export function ArticleCardTitle({
	children,
	className,
	...props
}: ArticleCardTitleProps) {
	return (
		<h3
			{...props}
			className={cn(
				'text-foreground line-clamp-2 text-lg leading-snug font-medium',
				className,
			)}
		>
			{children}
		</h3>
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

export type ArticleCardCategoryProps = ComponentProps<'div'>

export function ArticleCardCategory({
	children,
	className,
	...props
}: ArticleCardCategoryProps) {
	if (!children) return null

	return (
		<div
			{...props}
			className={cn(
				'typography-body-small text-foreground-muted mb-best-friends leading-none font-medium tracking-wide uppercase',
				className,
			)}
		>
			{children}
		</div>
	)
}

export interface ArticleCardProps extends ComponentProps<'div'> {
	href?: string
	title?: string
}

export function ArticleCard({
	href,
	title,
	children,
	className,
	...props
}: ArticleCardProps) {
	return (
		<article className={cn('group relative w-full', className)} {...props}>
			{href ? (
				<Link
					href={href}
					className="group focus-visible:outline-none"
					aria-label={title}
				>
					<div aria-hidden className="peer relative block w-full">
						{children}
					</div>
				</Link>
			) : (
				<div aria-hidden className="peer relative block w-full">
					{children}
				</div>
			)}
			<div className="sr-only">{children}</div>
		</article>
	)
}
