import { Suspense } from 'react'
import {
	HandPlatterIcon,
	LayoutDashboard,
	MonitorSmartphone,
	Paintbrush2Icon,
} from 'lucide-react'
import { type Metadata } from 'next'
import { getAlternateLanguages, getPathname } from 'routing'

import { InViewBackground } from '@repo/design-system/components/in-view-background'
import {
	Section,
	SectionHeader,
	SectionHeaderLabel,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { getTranslations } from '@repo/i18n/server'
import { type WithLocale } from '@repo/i18n/types'
import { createMetadata } from '@repo/seo/metadata'

import { BlogOverview } from '~/features/blog/components/blog-overview'
import { Cta } from '~/features/site/components/cta'
import { Features } from '~/features/site/components/features'
import { Highlights } from '~/features/site/components/highlights'
import { HomeJsonLd } from '~/features/site/components/home-json-ld'
import { WelcomeHero } from '~/features/site/components/welcome-hero/welcome-hero'
import { Testimonials } from '~/features/testimonials/components/testimonials'
import { WorkOverview } from '~/features/work/components/work-overview'

type PageProps = {
	params: Promise<WithLocale>
}

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { locale } = await props.params
	const t = await getTranslations('home.page')

	const title = t('_meta.title')
	const description = t('_meta.description')

	return createMetadata({
		title,
		description,
		image: '/images/og.png',
		alternates: {
			canonical: getPathname({ locale, href: '/' }),
			languages: getAlternateLanguages('/'),
		},
		locale,
	})
}

async function HomeFeaturesSection() {
	const t = await getTranslations('home.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderLabel>{t('features.label')}</SectionHeaderLabel>
				<SectionHeaderTitle>{t('features.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('features.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<Features
				items={[
					{
						title: t('features.webdesign.title'),
						description: t('features.webdesign.description'),
						href: '/expertise/webdesign',
						icon: <MonitorSmartphone />,
					},
					{
						title: t('features.uxui-design.title'),
						description: t('features.uxui-design.description'),
						href: '/expertise/uxui-design',
						icon: <LayoutDashboard />,
					},
					{
						title: t('features.branding.title'),
						description: t('features.branding.description'),
						href: '/expertise/branding',
						icon: <Paintbrush2Icon />,
					},
					{
						title: t('features.freelance.title'),
						description: t('features.freelance.description'),
						href: '/about',
						icon: <HandPlatterIcon />,
					},
				]}
			/>
		</Section>
	)
}

async function HomeCtaSection() {
	const t = await getTranslations('home.page')

	return (
		<Section>
			<Cta
				title={t('cta.title')}
				subtitle={t('cta.subtitle')}
				link={{ href: '/contact', label: t('cta.action') }}
			/>
		</Section>
	)
}

async function HomeHighlightsSection() {
	const t = await getTranslations('home.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('highlights.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>
					{t('highlights.subtitle')}
				</SectionHeaderSubtitle>
			</SectionHeader>

			<Highlights
				items={[
					{
						id: 'webdesign',
						image: {
							src: '/images/blog/remix-impressions.jpg',
							alt: t('highlights.webdesign.image.alt'),
						},
						category: t('highlights.category'),
						title: t('highlights.webdesign.title'),
						description: t('highlights.webdesign.description'),
						href: '/expertise/webdesign',
					},
					{
						id: 'freelance',
						image: {
							src: '/images/blog/clean-desk-freelance.jpg',
							alt: t('highlights.freelance.image.alt'),
						},
						category: t('highlights.category'),
						title: t('highlights.freelance.title'),
						description: t('highlights.freelance.description'),
						href: '/about',
					},
					{
						id: 'branding',
						image: {
							src: '/images/blog/branding-highlight.jpg',
							alt: t('highlights.branding.image.alt'),
						},
						category: t('highlights.category'),
						title: t('highlights.branding.title'),
						description: t('highlights.branding.description'),
						href: '/expertise/branding',
					},
				]}
			/>
		</Section>
	)
}

async function HomeBlogSection() {
	const t = await getTranslations('home.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderLabel>{t('blog.label')}</SectionHeaderLabel>
				<SectionHeaderTitle>{t('blog.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('blog.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<BlogOverview count={2} />
		</Section>
	)
}

async function HomeCaseStudySection() {
	const t = await getTranslations('home.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderLabel>{t('caseStudy.label')}</SectionHeaderLabel>
				<SectionHeaderTitle>{t('caseStudy.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('caseStudy.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<WorkOverview count={1} featuredEnabled tags={['equilibra website']} />
		</Section>
	)
}

export default async function HomePage(props: PageProps) {
	await props.params

	return (
		<>
			<HomeJsonLd />
			{/* Hero chrome paints first; Suspense lets hero i18n + below-fold sections resolve in parallel */}
			<div className="-mt-site-header pt-site-header bg-background-muted relative flex min-h-dvh flex-col justify-center">
				<Suspense
					fallback={
						<div className="bg-background-muted min-h-dvh" aria-hidden />
					}
				>
					<WelcomeHero />
				</Suspense>
			</div>

			<Suspense fallback={null}>
				<HomeFeaturesSection />
			</Suspense>
			<Suspense fallback={null}>
				<HomeCtaSection />
			</Suspense>
			<Suspense fallback={null}>
				<HomeHighlightsSection />
			</Suspense>
			<Suspense fallback={null}>
				<HomeBlogSection />
			</Suspense>
			<Suspense fallback={null}>
				<InViewBackground className="bg-info-container/50">
					<Section>
						<Testimonials />
					</Section>
				</InViewBackground>
			</Suspense>
			<Suspense fallback={null}>
				<HomeCaseStudySection />
			</Suspense>
		</>
	)
}
