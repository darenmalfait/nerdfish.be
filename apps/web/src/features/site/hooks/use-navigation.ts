'use client'

import {
	BoxIcon,
	CodeIcon,
	type LucideIcon,
	MonitorSmartphoneIcon,
	PaletteIcon,
	PenToolIcon,
} from 'lucide-react'

import { useTranslations } from '@repo/i18n/client'

// Contact doubles as the call to action, like Craft's "Try Craft Free" pill
export const CALL_TO_ACTION_HREF = '/contact'

export interface SubNavItem {
	label: string
	description: string
	href: string
	icon: LucideIcon
}

export interface NavigationItem {
	label: string
	href: string
	sub?: SubNavItem[]
}

export interface Navigation {
	main: NavigationItem[]
}

export function useNavigation(): Navigation {
	const t = useTranslations('global.navigation')

	const main: Navigation['main'] = [
		{
			label: t('main.expertise.label'),
			href: '',
			sub: [
				{
					label: t('main.expertise.webdesign.title'),
					description: t('main.expertise.webdesign.description'),
					href: '/expertise/webdesign',
					icon: MonitorSmartphoneIcon,
				},
				{
					label: t('main.expertise.uxui.title'),
					description: t('main.expertise.uxui.description'),
					href: '/expertise/uxui-design',
					icon: PenToolIcon,
				},
				{
					label: t('main.expertise.freelance.title'),
					description: t('main.expertise.freelance.description'),
					href: '/about',
					icon: CodeIcon,
				},
				{
					label: t('main.expertise.branding.title'),
					description: t('main.expertise.branding.description'),
					href: '/expertise/branding',
					icon: PaletteIcon,
				},
				{
					label: t('main.expertise.3dprinting.title'),
					description: t('main.expertise.3dprinting.description'),
					href: '/expertise/3d-printing',
					icon: BoxIcon,
				},
			],
		},
		{
			label: t('main.about.label'),
			href: '/about',
		},
		{
			label: t('main.blog.label'),
			href: '/blog',
		},
		{
			label: t('main.work.label'),
			href: '/work',
		},
		{
			label: t('main.contact.label'),
			href: '/contact',
		},
	]

	return { main }
}
