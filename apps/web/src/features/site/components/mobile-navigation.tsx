'use client'

import { useId, useState } from 'react'
import { Button } from '@nerdfish/react/button'
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@nerdfish/react/drawer'
import { MenuIcon, XIcon } from 'lucide-react'
import { usePathname } from 'routing'

import { Logo } from '@repo/design-system/icons'
import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'
import {
	getTopLevelNavHrefs,
	isSubNavItemActive,
	isTopLevelNavItemActive,
} from '~/features/site/utils/navigation-active'

import {
	CALL_TO_ACTION_HREF,
	useNavigation,
	type NavigationItem,
	type SubNavItem,
} from '../hooks/use-navigation'

import { LocaleSwitcher } from './locale-switcher'

function ExpertiseCard({
	item,
	isActive,
	onNavigate,
}: {
	item: SubNavItem
	isActive: boolean
	onNavigate: () => void
}) {
	const { icon: Icon, label, href } = item

	return (
		<li>
			<Link
				href={href}
				onClick={onNavigate}
				aria-current={isActive ? 'page' : undefined}
				className={cn(
					'rounded-container p-friends gap-best-friends text-foreground flex h-full items-center text-sm font-semibold transition-colors',
					isActive
						? 'bg-state-selected'
						: 'bg-foreground/5 hover:bg-foreground/10',
				)}
			>
				<Icon aria-hidden className="size-5 shrink-0" />
				{label}
			</Link>
		</li>
	)
}

function PageLink({
	item,
	isActive,
	onNavigate,
}: {
	item: NavigationItem
	isActive: boolean
	onNavigate: () => void
}) {
	return (
		<li>
			<Link
				href={item.href}
				onClick={onNavigate}
				aria-current={isActive ? 'page' : undefined}
				className={cn(
					'px-friends py-best-friends text-foreground block rounded-full text-2xl font-medium transition-colors',
					isActive ? 'bg-state-selected' : 'hover:bg-state-hover',
				)}
			>
				{item.label}
			</Link>
		</li>
	)
}

export function MobileNavigation({ className }: { className?: string }) {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false)
	const { main: navigation } = useNavigation()
	const pathname = usePathname()
	const t = useTranslations('global')
	const expertiseHeadingId = useId()

	const topLevelHrefs = getTopLevelNavHrefs(navigation)
	const expertise = navigation.find((item) => item.sub?.length)
	const pages = navigation.filter(
		(item) => !item.sub?.length && item.href !== CALL_TO_ACTION_HREF,
	)
	const callToAction = navigation.find(
		(item) => item.href === CALL_TO_ACTION_HREF,
	)

	function handleNavigate() {
		setIsDrawerOpen(false)
	}

	return (
		<Drawer direction="left" open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
			<DrawerTrigger className="lg:hidden" asChild>
				<Button
					variant="ghost"
					icon
					aria-label={t('navigation.openMenu')}
					className={cn(
						'text-foreground hover:bg-background-muted! p-0',
						className,
					)}
				>
					<MenuIcon className="size-4" aria-hidden />
				</Button>
			</DrawerTrigger>
			<DrawerContent className="bg-background rounded-r-container! z-50 flex h-dvh w-[90vw] max-w-sm flex-col">
				<DrawerHeader className="p-casual pb-0">
					<DrawerTitle className="flex items-center justify-between">
						<Link
							href="/"
							onClick={handleNavigate}
							aria-label={t('navigation.home')}
						>
							<Logo className="h-6 w-auto" aria-hidden />
						</Link>
						<Button
							variant="ghost"
							icon
							className="rounded-full"
							aria-label={t('navigation.closeMenu')}
							onClick={handleNavigate}
						>
							<XIcon className="size-4" aria-hidden />
						</Button>
					</DrawerTitle>
					<DrawerDescription className="sr-only">
						{t('navigation.pages')}
					</DrawerDescription>
				</DrawerHeader>

				<nav
					aria-label={t('navigation.pages')}
					className="p-casual gap-casual flex flex-1 flex-col overflow-y-auto"
				>
					{expertise?.sub?.length ? (
						<section aria-labelledby={expertiseHeadingId}>
							<h2
								id={expertiseHeadingId}
								className="text-foreground-muted mb-best-friends text-sm font-medium tracking-wider uppercase"
							>
								{expertise.label}
							</h2>
							<ul className="gap-best-friends grid grid-cols-2">
								{expertise.sub.map((item) => (
									<ExpertiseCard
										key={item.href}
										item={item}
										isActive={isSubNavItemActive(
											pathname,
											item.href,
											topLevelHrefs,
										)}
										onNavigate={handleNavigate}
									/>
								))}
							</ul>
						</section>
					) : null}

					<ul className="gap-bff flex flex-col">
						{pages.map((item) => (
							<PageLink
								key={item.href}
								item={item}
								isActive={isTopLevelNavItemActive(pathname, item.href)}
								onNavigate={handleNavigate}
							/>
						))}
					</ul>

					{/* Contact sits at the bottom as the call to action, like the header's pill */}
					<div className="gap-friends mt-auto flex flex-col">
						{callToAction ? (
							<Button
								size="lg"
								className="w-full rounded-full"
								render={
									<Link href={callToAction.href} onClick={handleNavigate}>
										{callToAction.label}
									</Link>
								}
							/>
						) : null}
						<LocaleSwitcher variant="ghost" className="self-start" />
					</div>
				</nav>
			</DrawerContent>
		</Drawer>
	)
}
