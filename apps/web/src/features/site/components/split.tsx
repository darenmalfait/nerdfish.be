import { type ComponentProps } from 'react'
import { Skeleton } from '@nerdfish/react/skeleton'
import Image from 'next/image'

import { cn } from '@repo/lib/utils/class'

export type SplitImageProps = ComponentProps<typeof Image>

export function SplitImage({ className, ...props }: SplitImageProps) {
	return (
		<div
			className={cn(
				'rounded-page bg-background-muted p-friends shadow-floating w-full lg:col-span-6',
				className,
			)}
		>
			<div className="rounded-container relative aspect-square w-full overflow-hidden">
				<Skeleton className="rounded-container absolute inset-0 size-full" />

				<Image
					className="motion-blur-in-3xl motion-duration-500 rounded-container absolute inset-0 size-full object-cover object-top"
					width={720}
					height={720}
					{...props}
				/>
			</div>
		</div>
	)
}

export type SplitTitleProps = ComponentProps<'h2'>

export function SplitTitle({ className, ...props }: SplitTitleProps) {
	return (
		<h2
			// The margin adds to SplitContent's gap so the title stands apart from its paragraphs
			className={cn(
				'text-foreground mb-friends text-4xl leading-[1.1] font-semibold tracking-tight text-balance lg:text-5xl',
				className,
			)}
			{...props}
		/>
	)
}

export type SplitContentProps = ComponentProps<'div'>

export function SplitContent({
	children,
	className,
	...props
}: SplitContentProps) {
	return (
		<div
			className={cn(
				'gap-casual text-foreground-muted flex w-full flex-col text-lg leading-relaxed lg:col-span-6 lg:max-w-lg',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}

export type SplitProps = ComponentProps<'div'>

export function Split({ children, className, ...props }: SplitProps) {
	return (
		<div
			className={cn(
				'gap-acquaintances grid items-center lg:grid-cols-12',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}
