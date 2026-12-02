'use client'

import { Logo } from '@repo/design-system/icons'
import { useTranslations } from '@repo/i18n/client'

import { Link } from '~/components/link'

import { LocaleSwitcher } from './locale-switcher'
import { MobileNavigation } from './mobile-navigation'
import { SiteNavigation } from './site-navigation'

function HeaderLogo() {
	const t = useTranslations('global.navigation')

	return (
		<Link
			href="/"
			aria-label={t('home')}
			className="px-best-friends text-foreground flex shrink-0 items-center"
		>
			<Logo className="h-6 w-auto" />
		</Link>
	)
}

export function SiteHeader() {
	return (
		<div className="h-site-header px-best-friends sticky top-0 z-10 flex w-full items-center print:hidden">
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
