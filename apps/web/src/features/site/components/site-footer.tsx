'use client'

import { type ComponentProps, type ReactNode } from 'react'
import { Button } from '@nerdfish/react/button'
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@nerdfish/react/tooltip'
import { LibrarySquareIcon } from 'lucide-react'

import { Logo } from '@repo/design-system/icons'
import { companyInfo } from '@repo/global-settings/company-info'
import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'
import { kebabCase } from '@repo/lib/utils/string'

import { Link } from '~/components/link'
import { ThemeToggle } from '~/components/theme-toggle'

import { useNavigation } from '../hooks/use-navigation'

import { LocaleSwitcher } from './locale-switcher'
import { SocialLinks } from './site-navigation'

const SOURCE_CODE_URL = 'https://github.com/darenmalfait/nerdfish.be'

function FooterHeading({ id, children }: { id: string; children: ReactNode }) {
	return (
		<h2
			id={id}
			className="typography-body-small text-foreground mb-friends font-medium tracking-wide uppercase"
		>
			{children}
		</h2>
	)
}

function FooterLinkList({
	id,
	heading,
	links,
}: {
	id: string
	heading: string
	links: { label: string; href: string }[]
}) {
	return (
		<nav aria-labelledby={id}>
			<FooterHeading id={id}>{heading}</FooterHeading>
			<ul className="gap-best-friends flex flex-col">
				{links.map((link) => (
					<li key={link.href}>
						<Link
							href={link.href}
							className="text-foreground-muted hover:text-foreground transition-colors"
						>
							{link.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	)
}

function FooterAbout() {
	const t = useTranslations('footer')

	return (
		<section aria-labelledby="footer-heading" className="lg:col-span-5">
			<h2 id="footer-heading">
				<Logo className="text-foreground h-10 w-auto" aria-hidden />
				<span className="sr-only">Nerdfish</span>
			</h2>
			<p className="mt-friends text-foreground-muted max-w-sm leading-relaxed">
				{t.rich('tagline', {
					link: (chunks) => (
						<Link
							href={SOURCE_CODE_URL}
							className="text-foreground hover:text-foreground-muted underline underline-offset-4 transition-colors"
						>
							{chunks}
						</Link>
					),
				})}
			</p>
			<section aria-labelledby="follow-us-heading" className="mt-casual">
				<FooterHeading id="follow-us-heading">{t('follow-us')}</FooterHeading>
				<SocialLinks />
			</section>
		</section>
	)
}

function FooterNavigation() {
	const t = useTranslations('footer')
	const { main: navigation } = useNavigation()

	const pages = navigation.filter((item) => !item.sub)
	const groups = navigation.filter((item) => item.sub)

	return (
		<div className="gap-casual grid grid-cols-2 lg:col-span-6 lg:col-start-7">
			<FooterLinkList
				id="footer-pages-heading"
				heading={t('pages')}
				links={pages}
			/>
			{groups.map((group) => (
				<FooterLinkList
					key={group.label}
					id={`footer-${kebabCase(group.label)}-heading`}
					heading={group.label}
					links={group.sub ?? []}
				/>
			))}
		</div>
	)
}

function FooterBottom() {
	const t = useTranslations('footer')
	const wikiT = useTranslations('wiki.page')
	const { companyName, email, vat } = companyInfo
	const currentYear = new Date().getFullYear()

	return (
		<div className="mt-proximity-3 gap-casual lg:mt-acquaintances flex flex-col md:flex-row md:items-center md:justify-between">
			<p className="text-foreground-muted gap-bff sm:gap-x-friends flex flex-col text-sm sm:flex-row sm:flex-wrap">
				<span>
					© {currentYear} {companyName}
				</span>
				<Link
					href="/privacy"
					className="hover:text-foreground transition-colors"
				>
					{t('privacy')}
				</Link>
				<span>{email}</span>
				<span>{vat}</span>
			</p>
			<div className="gap-best-friends flex flex-wrap items-center">
				<LocaleSwitcher />
				<Tooltip>
					<TooltipTrigger
						render={
							<Button
								variant="outline"
								icon
								className="h-11.5 w-auto!"
								aria-label={wikiT('title')}
								render={<Link href="/wiki" />}
							>
								<LibrarySquareIcon />
							</Button>
						}
					/>
					<TooltipContent>{wikiT('title')}</TooltipContent>
				</Tooltip>
				<ThemeToggle />
			</div>
		</div>
	)
}

export type SiteFooterProps = ComponentProps<'footer'>

export function SiteFooter({ className, ...props }: SiteFooterProps) {
	return (
		<footer
			className={cn(
				'mt-casual px-best-friends pb-best-friends print:hidden',
				className,
			)}
			{...props}
		>
			{/* Scoping the dark token set keeps the panel dark in both themes, and the theme-aware controls inside it stay readable */}
			<div className="dark rounded-container lg:rounded-page bg-background-muted text-foreground">
				<div className="px-casual py-proximity-3 lg:px-proximity-2 lg:py-acquaintances">
					<div className="gap-proximity-3 lg:gap-acquaintances grid lg:grid-cols-12">
						<FooterAbout />
						<FooterNavigation />
					</div>
					<FooterBottom />
				</div>
			</div>
		</footer>
	)
}
