import { type ComponentProps, type ReactNode } from 'react'
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@nerdfish/react/breadcrumb'
import { Skeleton } from '@nerdfish/react/skeleton'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@repo/lib/utils/class'

export function ArticleHeader({
	className,
	...props
}: ComponentProps<'header'>) {
	return (
		<header
			className={cn('mb-casual mx-auto w-full max-w-3xl', className)}
			{...props}
		/>
	)
}

export function ArticleBreadcrumb({
	parent,
	current,
}: {
	parent: { href: string; label: string }
	current: string
}) {
	return (
		<Breadcrumb className="mb-casual">
			<BreadcrumbList className="text-foreground-muted text-sm">
				<BreadcrumbItem>
					<BreadcrumbLink
						render={<Link href={parent.href}>{parent.label}</Link>}
					/>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbPage className="line-clamp-1">{current}</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>
	)
}

export function ArticleTitle({ className, ...props }: ComponentProps<'h1'>) {
	return (
		<h1
			className={cn(
				'text-foreground text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl',
				className,
			)}
			{...props}
		/>
	)
}

export function ArticleDescription({
	className,
	children,
	...props
}: ComponentProps<'p'>) {
	if (!children) return null

	return (
		<p
			className={cn(
				'mt-friends text-foreground-muted text-xl leading-relaxed text-pretty',
				className,
			)}
			{...props}
		>
			{children}
		</p>
	)
}

export function ArticleMeta({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div
			className={cn(
				'mt-casual gap-best-friends flex flex-wrap items-center',
				className,
			)}
			{...props}
		/>
	)
}

export function ArticleMetaItem({
	className,
	...props
}: ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'bg-background-muted text-foreground rounded-base px-best-friends py-bff text-sm font-medium',
				className,
			)}
			{...props}
		/>
	)
}

export function ArticleImage({
	src,
	alt,
	blurDataURL,
	children,
}: {
	src?: string | null
	alt: string
	blurDataURL?: string
	children?: ReactNode
}) {
	if (!src) return null

	return (
		<figure className="mb-casual mx-auto w-full max-w-3xl">
			<div className="rounded-container bg-background-muted shadow-hairline relative aspect-video w-full overflow-hidden">
				<Skeleton className="rounded-container absolute inset-0 size-full" />
				<Image
					src={src}
					alt={alt}
					placeholder={blurDataURL ? 'blur' : undefined}
					blurDataURL={blurDataURL}
					className="absolute inset-0 size-full object-cover"
					width={1200}
					height={675}
					preload
				/>
			</div>
			{children}
		</figure>
	)
}

// The generic prose headings are page-title sized; in an article they should
// sit just above the body text and lead into their paragraph
const ARTICLE_HEADING_CLASS_NAMES = [
	'[&_:is(h2,h3,h4)]:text-foreground [&_:is(h2,h3,h4)]:font-semibold [&_:is(h2,h3,h4)]:tracking-tight [&_:is(h2,h3,h4)]:text-balance',
	'[&_h2]:mt-acquaintances [&_h2]:mb-friends [&_h2]:text-2xl lg:[&_h2]:text-3xl',
	'[&_h3]:mt-casual [&_h3]:mb-best-friends [&_h3]:text-xl',
	'[&_h4]:mt-casual [&_h4]:mb-best-friends [&_h4]:text-lg',
]

export function ArticleBody({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div
			className={cn(
				'typography mx-auto w-full max-w-3xl text-lg',
				ARTICLE_HEADING_CLASS_NAMES,
				className,
			)}
			{...props}
		/>
	)
}
