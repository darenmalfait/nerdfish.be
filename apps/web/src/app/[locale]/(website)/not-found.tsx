import Image from 'next/image'

import { SectionHeaderLabel } from '@repo/design-system/components/section'
import { getTranslations } from '@repo/i18n/server'

import {
	Hero,
	HeroContent,
	HeroCTA,
	HeroSubtitle,
	HeroTitle,
} from '~/features/site/components/hero'
import { NextPageLinks } from '~/features/site/components/next-page-links'

const NEXT_PAGES = ['work', 'blog', 'contact'] as const

export default async function NotFound() {
	const [t, tNavigation] = await Promise.all([
		getTranslations('global.notFound'),
		getTranslations('global.navigation.main'),
	])

	return (
		<Hero>
			{/* Decorative: the title below says what happened */}
			<Image
				src="/images/404-transparent.png"
				alt=""
				width={224}
				height={224}
				className="mb-casual mx-auto size-40 md:size-56"
				preload
			/>
			<HeroContent>
				<SectionHeaderLabel>404</SectionHeaderLabel>
				<HeroTitle title={t('title')} />
				<HeroSubtitle>{t('subtitle')}</HeroSubtitle>
			</HeroContent>
			<HeroCTA href="/">{t('action')}</HeroCTA>

			<NextPageLinks
				label={t('nextPages')}
				className="mt-acquaintances"
				links={NEXT_PAGES.map((page) => ({
					href: `/${page}`,
					title: tNavigation(`${page}.label`),
					description: t(`links.${page}`),
				}))}
			/>
		</Hero>
	)
}
