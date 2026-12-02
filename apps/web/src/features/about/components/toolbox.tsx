'use client'

import { useState } from 'react'
import { Toggle } from '@nerdfish/react/toggle'

import { useTranslations } from '@repo/i18n/client'

import {
	type SkillCategory,
	SkillItem,
	Skills,
	skills,
} from '~/components/skills'

const CATEGORIES = [
	...new Set(skills.flatMap((skill) => skill.category)),
] satisfies SkillCategory[]

const PILL_CLASS_NAME = 'px-friends rounded-full'

export function Toolbox() {
	const t = useTranslations('about.page.my-toolbox')
	const [category, setCategory] = useState<SkillCategory | null>(null)

	const visibleSkills = category
		? skills.filter((skill) => skill.category.some((item) => item === category))
		: skills

	return (
		<div className="gap-casual flex flex-col">
			<div
				role="group"
				aria-label={t('filter')}
				className="gap-bff flex flex-wrap"
			>
				<Toggle
					pressed={!category}
					onPressedChange={() => setCategory(null)}
					className={PILL_CLASS_NAME}
				>
					{t('categories.all')}
				</Toggle>
				{CATEGORIES.map((item) => (
					<Toggle
						key={item}
						pressed={category === item}
						onPressedChange={() => setCategory(item)}
						className={PILL_CLASS_NAME}
					>
						{t(`categories.${item}`)}
					</Toggle>
				))}
			</div>

			<Skills>
				{visibleSkills.map((skill) => (
					<SkillItem key={skill.name} skill={skill.name} />
				))}
			</Skills>
		</div>
	)
}
