'use client'

import { type ComponentProps } from 'react'
import { Button } from '@nerdfish/react/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@nerdfish/react/dropdown-menu'
import { GlobeIcon } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { basePathNames, usePathname, useRouter } from 'routing'

import { i18n, supportedLanguages } from '@repo/i18n/config'
import { cn } from '@repo/lib/utils/class'

type SharedPathname = keyof typeof basePathNames

function getLocaleSwitchHref(pathname: string): SharedPathname {
	if (pathname in basePathNames) {
		return pathname as SharedPathname
	}

	// Content like /blog/:slug isn't 1:1 across locales — drop to the section root
	const section = Object.keys(basePathNames)
		.filter((route) => route !== '/' && pathname.startsWith(`${route}/`))
		.toSorted((a, b) => b.length - a.length)[0]

	return (section as SharedPathname | undefined) ?? '/'
}

export type LocaleSwitcherProps = ComponentProps<typeof Button> & {
	display?: 'full' | 'icon'
}

export function LocaleSwitcher({
	className,
	variant = 'outline',
	display = 'full',
	...props
}: LocaleSwitcherProps) {
	const t = useTranslations('global')
	const currentLocale = useLocale()
	const pathname = usePathname()
	const router = useRouter()

	const selectedLanguage = supportedLanguages.find(
		(l) => l.code === currentLocale,
	)

	function switchLocale(locale: string) {
		router.replace(getLocaleSwitchHref(pathname), { locale })
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						variant={variant}
						icon={display === 'icon'}
						aria-label={t('switchLanguage')}
						className={cn('gap-best-friends', className)}
						{...props}
					>
						<GlobeIcon className="size-4" />
						{display === 'full' ? (
							<>
								<span aria-hidden className="hidden lg:flex">
									{selectedLanguage?.label}
								</span>
								<span aria-hidden className="lg:hidden">
									{selectedLanguage?.code}
								</span>
							</>
						) : null}
					</Button>
				}
			/>
			<DropdownMenuContent>
				<ul>
					{i18n.locales.map((locale) => {
						return (
							<li key={locale}>
								<DropdownMenuItem
									className="cursor-pointer"
									disabled={locale === currentLocale}
									onClick={() => switchLocale(locale)}
								>
									{supportedLanguages.find((l) => l.code === locale)?.label}
								</DropdownMenuItem>
							</li>
						)
					})}
				</ul>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
