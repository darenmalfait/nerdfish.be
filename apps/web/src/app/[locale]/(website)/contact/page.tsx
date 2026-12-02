import { Suspense } from 'react'
import { Building2Icon, ReceiptIcon } from 'lucide-react'
import { type Metadata } from 'next'
import { getAlternateLanguages, getPathname } from 'routing'

import {
	Section,
	SectionHeader,
	SectionHeaderLabel,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { companyInfo } from '@repo/global-settings/company-info'
import { getTranslations } from '@repo/i18n/server'
import { type WithLocale } from '@repo/i18n/types'
import { pageParams } from '@repo/og-utils/zod-params'
import { createMetadata } from '@repo/seo/metadata'

import { ContactCopyEmailButton } from '~/features/contact/components/contact-copy-email-button'
import { ContactFormViaButton } from '~/features/contact/components/contact-form-drawer'
import { SplitImage } from '~/features/site/components/split'

type PageProps = {
	params: Promise<WithLocale>
}

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { locale } = await props.params
	const t = await getTranslations('contact.page')

	const title = t('_meta.title')
	const description = t('_meta.description')

	return createMetadata({
		title,
		description,
		image: `/api/og?${pageParams.toSearchString({
			heading: title,
		})}`,
		alternates: {
			canonical: getPathname({ locale, href: '/contact' }),
			languages: getAlternateLanguages('/contact'),
		},
		locale,
	})
}

async function ContactHero() {
	const t = await getTranslations('contact.page')

	return (
		<Section>
			<div className="rounded-page bg-info-container shadow-floating p-casual gap-proximity-3 lg:p-acquaintances grid items-center lg:grid-cols-12">
				<div className="lg:col-span-7">
					<SectionHeader eager align="start" className="mb-0">
						<SectionHeaderLabel>{t('title')}</SectionHeaderLabel>
						<SectionHeaderTitle as="h1" className="lg:text-6xl">
							{t('contact.title')}
						</SectionHeaderTitle>
						<SectionHeaderSubtitle className="text-xl lg:text-2xl">
							{t('contact.subtitle')}
						</SectionHeaderSubtitle>
					</SectionHeader>

					<div className="mt-proximity-2 gap-friends flex flex-col items-start md:flex-row md:items-center">
						<ContactFormViaButton />
						<ContactCopyEmailButton />
					</div>

					<ul className="mt-casual gap-x-casual gap-y-best-friends text-foreground-muted flex flex-wrap text-sm">
						<li className="gap-best-friends flex items-center">
							<Building2Icon aria-hidden className="size-4" />
							{companyInfo.companyName}
						</li>
						<li className="gap-best-friends flex items-center">
							<ReceiptIcon aria-hidden className="size-4" />
							{t('content.vat')} {companyInfo.vat}
						</li>
					</ul>
				</div>

				<SplitImage
					src="/images/about/avatar.jpg"
					alt={t('image.alt')}
					className="bg-surface lg:col-span-5"
				/>
			</div>
		</Section>
	)
}

export default async function ContactPage(props: PageProps) {
	await props.params

	return (
		<Suspense fallback={null}>
			<ContactHero />
		</Suspense>
	)
}
