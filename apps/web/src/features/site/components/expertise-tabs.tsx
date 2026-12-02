import { getTranslations } from '@repo/i18n/server'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'

export type ExpertisePage =
	| '/expertise/webdesign'
	| '/expertise/uxui-design'
	| '/expertise/branding'
	| '/expertise/3d-printing'

export async function ExpertiseTabs({ current }: { current: ExpertisePage }) {
	const t = await getTranslations('expertise')
	const tNavigation = await getTranslations('global.navigation.main.expertise')

	const pages: { href: ExpertisePage; label: string }[] = [
		{ href: '/expertise/webdesign', label: t('webdesign.page.hero.title') },
		{ href: '/expertise/uxui-design', label: t('uxui-design.page.hero.title') },
		{ href: '/expertise/branding', label: t('branding.page.hero.title') },
		{ href: '/expertise/3d-printing', label: t('3d-printing.page.hero.title') },
	]

	return (
		<nav aria-label={tNavigation('label')} className="mt-casual">
			<ul className="gap-bff flex flex-wrap justify-center">
				{pages.map((page) => {
					const isCurrent = page.href === current

					return (
						<li key={page.href}>
							<Link
								href={page.href}
								aria-current={isCurrent ? 'page' : undefined}
								className={cn(
									'px-friends py-best-friends text-foreground focus-visible:ring-ring inline-flex rounded-full text-sm font-medium transition-colors outline-none focus-visible:ring-2',
									isCurrent ? 'bg-state-selected' : 'hover:bg-state-hover',
								)}
							>
								{page.label}
							</Link>
						</li>
					)
				})}
			</ul>
		</nav>
	)
}
