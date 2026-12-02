import { type ComponentProps, type ComponentType } from 'react'

import {
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'

import { Body as BaseBody } from '~/components/body'
import { ImageGrid } from '~/components/image-grid'
import { SkillItem, Skills, type SkillName } from '~/components/skills'

// Older case MDX still passes a `layout` prop; only these fields are used, so it never reaches the DOM
interface SkillsBlockProps {
	title: string
	description: string
	items: SkillName[]
}

function SkillsBlock({ title, description, items }: SkillsBlockProps) {
	return (
		<div>
			<SectionHeader>
				<SectionHeaderTitle>{title}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{description}</SectionHeaderSubtitle>
			</SectionHeader>
			<Skills>
				{items.map((item) => (
					<SkillItem key={item} skill={item} />
				))}
			</Skills>
		</div>
	)
}

// never: accepts components with any props, so the route can pass any block
export type WorkBodyComponents = Record<string, ComponentType<never>>

export function Body({
	components,
	...props
}: ComponentProps<typeof BaseBody> & { components?: WorkBodyComponents }) {
	return (
		<BaseBody
			{...props}
			components={{
				ImageGrid,
				Skills: SkillsBlock,
				...components,
			}}
		/>
	)
}
