import type * as React from 'react'

import {
	CSSIcon,
	FigmaIcon,
	GitIcon,
	HTMLIcon,
	JavascriptIcon,
	NextJSIcon,
	NodeIcon,
	ReactIcon,
	SanityIcon,
	SassIcon,
	TailwindIcon,
	TypescriptIcon,
	VSCodeIcon,
} from '@repo/design-system/icons'
import { cn } from '@repo/lib/utils/class'

export const skills = [
	{
		name: 'javascript',
		label: 'JavaScript',
		category: ['frontend', 'backend'],
		icon: JavascriptIcon,
	},
	{
		name: 'typescript',
		label: 'TypeScript',
		category: ['frontend', 'backend'],
		icon: TypescriptIcon,
	},
	{
		name: 'node',
		label: 'Node.js',
		category: ['backend'],
		icon: NodeIcon,
	},
	{
		name: 'react',
		label: 'React',
		category: ['frontend'],
		icon: ReactIcon,
	},
	{
		name: 'sass',
		label: 'Sass',
		category: ['frontend'],
		icon: SassIcon,
	},
	{
		name: 'tailwind',
		label: 'Tailwind CSS',
		category: ['frontend'],
		icon: TailwindIcon,
	},
	{
		name: 'sanity',
		label: 'Sanity',
		category: ['frontend'],
		icon: SanityIcon,
	},
	{
		name: 'vscode',
		label: 'VS Code',
		category: ['frontend'],
		icon: VSCodeIcon,
	},
	{
		name: 'css',
		label: 'CSS',
		category: ['frontend'],
		icon: CSSIcon,
	},
	{
		name: 'html',
		label: 'HTML',
		category: ['frontend'],
		icon: HTMLIcon,
	},
	{
		name: 'git',
		label: 'Git',
		category: ['frontend', 'backend'],
		icon: GitIcon,
	},
	{
		name: 'figma',
		label: 'Figma',
		category: ['design'],
		icon: FigmaIcon,
	},
	{
		name: 'next',
		label: 'Next.js',
		category: ['frontend', 'backend'],
		icon: NextJSIcon,
	},
] as const

export type SkillName = (typeof skills)[number]['name']
export type SkillCategory = (typeof skills)[number]['category'][number]

const SKILLS_BY_NAME = new Map<SkillName, (typeof skills)[number]>(
	skills.map((skill) => [skill.name, skill]),
)

export interface SkillItemProps extends React.ComponentProps<'li'> {
	skill?: SkillName
}

export function SkillItem({ skill, className, ...props }: SkillItemProps) {
	const item = skill ? SKILLS_BY_NAME.get(skill) : undefined
	if (!item) return null

	const { icon: SkillIcon, label } = item

	return (
		<li
			className={cn(
				'rounded-container bg-background-muted p-friends gap-best-friends flex flex-col items-center text-center',
				className,
			)}
			{...props}
		>
			<SkillIcon
				className="size-10 brightness-0 grayscale dark:invert"
				aria-hidden
			/>
			<span className="text-foreground text-sm font-medium">{label}</span>
		</li>
	)
}

export function Skills({
	children,
	className,
	...props
}: React.ComponentProps<'ul'>) {
	if (!children) return null

	return (
		<ul
			{...props}
			className={cn(
				'gap-best-friends grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6',
				className,
			)}
		>
			{children}
		</ul>
	)
}
