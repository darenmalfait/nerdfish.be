'use client'

import dynamic from 'next/dynamic'

import { Logo } from '@repo/design-system/icons'
import { useTranslations } from '@repo/i18n/client'

import { Link } from '~/components/link'

import { LocaleSwitcher } from './locale-switcher'
import { MobileNavigation } from './mobile-navigation'
import { SiteNavigation } from './site-navigation'

const Particles = dynamic(
	() =>
		import('@repo/design-system/components/particles').then((m) => m.Particles),
	{ ssr: false },
)

function HeaderLogo() {
	const t = useTranslations('global.navigation')

	return (
		<Link
			href="/"
			aria-label={t('home')}
			className="group/header-logo px-best-friends text-foreground relative flex shrink-0 items-center"
		>
			<Logo className="h-6 w-auto" />
			<div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/header-logo:opacity-100">
				<Particles />
			</div>
		</Link>
	)
}

export function SiteHeader() {
	return (
		<div className="py-friends px-best-friends sticky top-0 z-10 w-full print:hidden">
			<header className="bg-surface/85 dark:bg-surface-muted/85 shadow-floating gap-friends py-bff pr-bff pl-friends mx-auto flex w-full items-center rounded-full backdrop-blur-md backdrop-saturate-150 lg:w-fit">
				<HeaderLogo />
				<SiteNavigation />
				<div className="gap-bff ml-auto flex items-center">
					<LocaleSwitcher
						variant="ghost"
						display="icon"
						className="rounded-full"
					/>
					<MobileNavigation />
				</div>
			</header>
		</div>
	)
}
