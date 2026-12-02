'use client'

import { type ComponentPropsWithoutRef, type ReactNode, useRef } from 'react'
import { Button, buttonVariants } from '@nerdfish/react/button'
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuPopup,
	NavigationMenuPositioner,
	NavigationMenuTrigger,
} from '@nerdfish/react/navigation-menu'
import { MessageCircleIcon } from 'lucide-react'
import { usePathname } from 'routing'

import { AnimatedBackground } from '@repo/design-system/components/animated-background'
import { socials } from '@repo/global-settings/socials'
import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'
import { stripPreSlash } from '@repo/lib/utils/string'

import { Link } from '~/components/link'
import { getActiveMainNavLabel } from '~/features/site/utils/navigation-active'

import {
	useNavigation,
	type Navigation,
	type SubNavItem,
} from '../hooks/use-navigation'

// Craft-style menu cards, icon inline with the title. A foreground overlay (not a fixed colour)
// keeps them distinct from the panel in light and dark mode, whatever sits behind the menu
const SUB_NAV_CARD_CLASS_NAME =
	'bg-foreground/5 hover:bg-foreground/10! focus:bg-foreground/10! p-friends! gap-casual! flex h-full flex-col justify-between'

function SubNavigationCard({
	href,
	label,
	description,
	icon: Icon,
}: Pick<SubNavItem, 'href' | 'label' | 'description' | 'icon'>) {
	return (
		<li>
			<NavigationMenuLink
				className={SUB_NAV_CARD_CLASS_NAME}
				render={
					<Link href={`/${stripPreSlash(href)}`}>
						<span className="text-foreground gap-best-friends flex items-center font-semibold">
							<Icon aria-hidden className="size-5" />
							{label}
						</span>
						<span className="text-foreground-muted">{description}</span>
					</Link>
				}
			/>
		</li>
	)
}

function SubNavigationContactCard() {
	const t = useTranslations('global.navigation.main.expertise.contact')

	return (
		<SubNavigationCard
			href="/contact"
			label={t('prompt')}
			description={t('action')}
			icon={MessageCircleIcon}
		/>
	)
}

// Contact doubles as the header's call to action, like Craft's "Try Craft Free" pill
const CALL_TO_ACTION_HREF = '/contact'

const MAIN_ITEM_BASE_CLASS_NAME = cn(
	buttonVariants({ variant: 'ghost', size: 'sm', className: 'h-full' }),
	'text-foreground focus-visible:ring-ring relative flex h-full cursor-pointer items-center rounded-full bg-transparent text-sm font-medium whitespace-nowrap transition outline-none focus-within:ring-0 focus-visible:ring-2',
)

const MAIN_ITEM_VARIANT_CLASS_NAMES = {
	active: '',
	default: 'hover:bg-state-hover',
	callToAction:
		'bg-foreground text-background hover:bg-foreground/80 px-friends',
} as const

type MainItemVariant = keyof typeof MAIN_ITEM_VARIANT_CLASS_NAMES

function getMainItemClassName(variant: MainItemVariant) {
	return cn(MAIN_ITEM_BASE_CLASS_NAME, MAIN_ITEM_VARIANT_CLASS_NAMES[variant])
}

function getMainItemVariant({
	href,
	isActive,
}: {
	href: string
	isActive: boolean
}): MainItemVariant {
	if (href === CALL_TO_ACTION_HREF) return 'callToAction'
	return isActive ? 'active' : 'default'
}

function MainNavigationItem({
	isActive,
	href,
	label,
	sub,
	...props
}: Omit<ComponentPropsWithoutRef<'a'>, 'href'> &
	Navigation['main'][number] & { isActive: boolean }) {
	if (!sub?.length && !href) return null

	if (!sub?.length) {
		return (
			<NavigationMenuItem
				className="h-full"
				render={
					<NavigationMenuLink
						className={getMainItemClassName(
							getMainItemVariant({ href, isActive }),
						)}
						render={
							<Link
								{...props}
								href={`/${stripPreSlash(href)}`}
								aria-current={isActive ? 'page' : undefined}
							>
								{label}
							</Link>
						}
					/>
				}
			/>
		)
	}

	return (
		<NavigationMenuItem
			className="h-full"
			render={
				<span>
					<NavigationMenuTrigger
						aria-current={isActive ? 'page' : undefined}
						className={getMainItemClassName(isActive ? 'active' : 'default')}
					>
						{label}
					</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="gap-best-friends grid grid-cols-3 lg:w-2xl">
							{sub.map((subNavItem) => (
								<SubNavigationCard key={subNavItem.label} {...subNavItem} />
							))}
							<SubNavigationContactCard />
						</ul>
					</NavigationMenuContent>
				</span>
			}
		/>
	)
}

function SocialLink({
	href,
	label,
	children,
}: {
	href?: string
	label: string
	children: ReactNode
}) {
	if (!href) return null

	return (
		<li>
			<Button
				variant="outline"
				size="sm"
				className="rounded-full"
				render={
					<Link aria-label={label} href={href}>
						{children}
					</Link>
				}
			/>
		</li>
	)
}

export function SocialLinks() {
	const t = useTranslations('global.socials')

	return (
		<nav aria-label={t('label')}>
			<ul className="gap-best-friends flex flex-row flex-wrap items-center">
				<SocialLink href={socials.twitter} label={t('twitter')}>
					Twitter
				</SocialLink>
				<SocialLink href={socials.bluesky} label={t('bluesky')}>
					Bluesky
				</SocialLink>
				<SocialLink href={socials.facebook} label={t('facebook')}>
					Facebook
				</SocialLink>
				<SocialLink href={socials.instagram} label={t('instagram')}>
					Instagram
				</SocialLink>
				<SocialLink href={socials.linkedIn} label={t('linkedIn')}>
					LinkedIn
				</SocialLink>
				<SocialLink href={socials.github} label={t('github')}>
					Github
				</SocialLink>
			</ul>
		</nav>
	)
}

export function SiteNavigation() {
	const { main: navigation } = useNavigation()
	const pathname = usePathname()
	const t = useTranslations('global')
	const ref = useRef<HTMLUListElement>(null)

	const activeId = getActiveMainNavLabel(navigation, pathname)

	return (
		<div className="relative hidden lg:flex">
			<NavigationMenu ref={ref} aria-label="main">
				<NavigationMenuList
					className="space-x-bff relative flex h-full flex-1"
					aria-label={t('navigation.pages')}
				>
					<AnimatedBackground
						value={activeId}
						className="bg-state-selected h-full rounded-full"
						transition={{
							type: 'spring',
							bounce: 0.2,
							duration: 0.3,
						}}
					>
						{navigation.map((mainNavItem) => {
							return (
								<li
									key={mainNavItem.label}
									data-id={mainNavItem.label}
									className="h-full"
								>
									<MainNavigationItem
										isActive={activeId === mainNavItem.label}
										{...mainNavItem}
									/>
								</li>
							)
						})}
					</AnimatedBackground>
				</NavigationMenuList>
				<NavigationMenuPositioner sideOffset={8}>
					{/* The header pill's frosted surface, without the hairline outline. nest-* lets the cards' rounded-inner sit concentric inside the content's best-friends padding */}
					<NavigationMenuPopup className="bg-surface/85 dark:bg-surface-muted/85 rounded-container nest-radius-container nest-inset-best-friends outline-0 backdrop-blur-md backdrop-saturate-150" />
				</NavigationMenuPositioner>
			</NavigationMenu>
		</div>
	)
}
