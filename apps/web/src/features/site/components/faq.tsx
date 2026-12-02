'use client'

import { useId, type ComponentProps } from 'react'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@nerdfish/react/accordion'

import { cn } from '@repo/lib/utils/class'

export interface FaqItemProps extends Omit<
	ComponentProps<typeof AccordionItem>,
	'value'
> {
	question: string
	answer: string
}

export function FaqItem({
	question,
	answer,
	id: idProp,
	className,
	...props
}: FaqItemProps) {
	const id = useId()

	return (
		<AccordionItem
			{...props}
			value={idProp ?? id}
			className={cn(
				'bg-background-muted rounded-container border-0',
				className,
			)}
		>
			<AccordionTrigger className="px-friends py-casual rounded-container text-foreground text-lg font-semibold tracking-tight md:text-xl">
				{question}
			</AccordionTrigger>
			{/* The panel's own inner wrapper already pads px/pb-friends; this tops the bottom up to match the question's py-casual */}
			<AccordionContent className="pb-best-friends">
				<p className="text-foreground-muted max-w-2xl text-base leading-relaxed md:text-lg">
					{answer}
				</p>
			</AccordionContent>
		</AccordionItem>
	)
}

export type FaqProps = ComponentProps<typeof Accordion>

export function Faq({ className, children, ...props }: FaqProps) {
	return (
		<Accordion
			{...props}
			className={cn('space-y-best-friends mx-auto max-w-3xl', className)}
		>
			{children}
		</Accordion>
	)
}
