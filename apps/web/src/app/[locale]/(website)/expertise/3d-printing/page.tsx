import { Suspense } from 'react'
import { Layers, Leaf, Palette, Zap } from 'lucide-react'
import { type Metadata } from 'next'
import { getAlternateLanguages, getPathname } from 'routing'

import {
	Section,
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { getTranslations } from '@repo/i18n/server'
import { type WithLocale } from '@repo/i18n/types'
import { pageParams } from '@repo/og-utils/zod-params'
import { createMetadata } from '@repo/seo/metadata'

import { ImageGrid } from '~/components/image-grid'
import { Cta } from '~/features/site/components/cta'
import { ExpertiseTabs } from '~/features/site/components/expertise-tabs'
import { Faq, FaqItem } from '~/features/site/components/faq'
import { Features } from '~/features/site/components/features'
import {
	Hero,
	HeroContent,
	HeroSubtitle,
	HeroTitle,
} from '~/features/site/components/hero'
import { Pricing } from '~/features/site/components/pricing'

type PageProps = {
	params: Promise<WithLocale>
}

const FAQ_ITEM_IDS = ['0', '1', '2', '3', '4', '5', '6'] as const

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { locale } = await props.params
	const t = await getTranslations('expertise.3d-printing.page')

	const title = t('_meta.title')
	const description = t('_meta.description')

	return createMetadata({
		title,
		description,
		image: `/api/og?${pageParams.toSearchString({
			heading: title,
		})}`,
		alternates: {
			canonical: getPathname({ locale, href: '/expertise/3d-printing' }),
			languages: getAlternateLanguages('/expertise/3d-printing'),
		},
		locale,
	})
}

async function ThreeDPrintingHero() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Hero>
			<HeroContent>
				<HeroTitle title={t('hero.title')} />
				<HeroSubtitle>{t('hero.subtitle')}</HeroSubtitle>
			</HeroContent>
			<ExpertiseTabs current="/expertise/3d-printing" />
		</Hero>
	)
}

async function ThreeDPrintingFeaturesSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('features.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('features.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<Features
				items={[
					{
						title: t('features.items.0.title'),
						description: t('features.items.0.description'),
						icon: <Zap />,
					},
					{
						title: t('features.items.1.title'),
						description: t('features.items.1.description'),
						icon: <Layers />,
					},
					{
						title: t('features.items.2.title'),
						description: t('features.items.2.description'),
						icon: <Palette />,
					},
					{
						title: t('features.items.3.title'),
						description: t('features.items.3.description'),
						icon: <Leaf />,
					},
				]}
			/>
		</Section>
	)
}

async function ThreeDPrintingCtaSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<Cta
				title={t('cta.title')}
				subtitle={t('cta.subtitle')}
				link={{ href: '/contact', label: t('cta.label') }}
			/>
		</Section>
	)
}

async function ThreeDPrintingFaqSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('faq.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('faq.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<Faq>
				{FAQ_ITEM_IDS.map((id) => (
					<FaqItem
						key={id}
						question={t(`faq.items.${id}.question`)}
						answer={t(`faq.items.${id}.answer`)}
					/>
				))}
			</Faq>
		</Section>
	)
}

async function ThreeDPrintingPricingSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('pricing.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('pricing.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<Pricing
				plans={[
					{
						title: t('pricing.items.0.title'),
						description: t('pricing.items.0.description'),
						features: t('pricing.items.0.features').split('|'),
						href: '/contact',
						buttonText: t('pricing.items.0.buttonText'),
						isPopular: true,
					},
					{
						title: t('pricing.items.1.title'),
						description: t('pricing.items.1.description'),
						features: t('pricing.items.1.features').split('|'),
						href: '/contact',
						buttonText: t('pricing.items.1.buttonText'),
					},
				]}
			/>
		</Section>
	)
}

async function ThreeDPrintingDeskStorageSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('desk-storage.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>
					{t('desk-storage.subtitle')}
				</SectionHeaderSubtitle>
			</SectionHeader>
			<ImageGrid
				items={[
					{
						image: {
							alt: t('desk-storage.items.0.description'),
							src: '/images/prints/IMG_2867.jpeg',
						},
					},
					{
						image: {
							alt: t('desk-storage.items.1.description'),
							src: '/images/prints/IMG_2864.jpeg',
						},
					},
					{
						image: {
							alt: t('desk-storage.items.2.description'),
							src: '/images/prints/IMG_2863.jpeg',
						},
					},
				]}
			/>
		</Section>
	)
}

async function ThreeDPrintingToysSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('toys.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('toys.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<ImageGrid
				items={[
					{
						image: {
							alt: t('toys.items.0.description'),
							src: '/images/prints/IMG_2835.jpeg',
						},
					},
					{
						image: {
							alt: t('toys.items.1.description'),
							src: '/images/prints/IMG_2828.jpeg',
						},
					},
					{
						image: {
							alt: t('toys.items.2.description'),
							src: '/images/prints/IMG_2833.jpeg',
						},
					},
					{
						image: {
							alt: t('toys.items.3.description'),
							src: '/images/prints/IMG_2836.jpeg',
						},
					},
				]}
			/>
		</Section>
	)
}

async function ThreeDPrintingMiscSection() {
	const t = await getTranslations('expertise.3d-printing.page')

	return (
		<Section>
			<SectionHeader>
				<SectionHeaderTitle>{t('misc.title')}</SectionHeaderTitle>
				<SectionHeaderSubtitle>{t('misc.subtitle')}</SectionHeaderSubtitle>
			</SectionHeader>
			<ImageGrid
				items={[
					{
						image: {
							alt: t('misc.items.0.description'),
							src: '/images/prints/IMG_2815.jpeg',
						},
					},
					{
						image: {
							alt: t('misc.items.1.description'),
							src: '/images/prints/IMG_2830.jpeg',
						},
					},
					{
						image: {
							alt: t('misc.items.2.description'),
							src: '/images/prints/IMG_2852.jpeg',
						},
					},
				]}
			/>
		</Section>
	)
}

export default async function ThreeDPrintingPage(props: PageProps) {
	await props.params

	return (
		<>
			<Suspense fallback={null}>
				<ThreeDPrintingHero />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingFeaturesSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingDeskStorageSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingToysSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingMiscSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingPricingSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingFaqSection />
			</Suspense>
			<Suspense fallback={null}>
				<ThreeDPrintingCtaSection />
			</Suspense>
		</>
	)
}
