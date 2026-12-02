import { type Metadata } from 'next'
import { getAlternateLanguages, getPathname } from 'routing'

import { Section } from '@repo/design-system/components/section'
import { companyInfo } from '@repo/global-settings/company-info'
import { getTranslations } from '@repo/i18n/server'
import { type WithLocale } from '@repo/i18n/types'
import { createMetadata } from '@repo/seo/metadata'

import {
	ArticleBody,
	ArticleDescription,
	ArticleHeader,
	ArticleMeta,
	ArticleMetaItem,
	ArticleTitle,
} from '~/components/article'
import { Link } from '~/components/link'

type PageProps = {
	params: Promise<WithLocale>
}

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { locale } = await props.params
	const t = await getTranslations('privacy.page')

	return createMetadata({
		title: t('_meta.title'),
		description: t('_meta.description'),
		alternates: {
			canonical: getPathname({ locale, href: '/privacy' }),
			languages: getAlternateLanguages('/privacy'),
		},
		locale,
		robots: { index: true, follow: true },
	})
}

export default async function PrivacyPage(props: PageProps) {
	await props.params

	const t = await getTranslations('privacy.page')

	const sections = [
		'controller',
		'data',
		'legalBasis',
		'retention',
		'rights',
	] as const

	return (
		<Section>
			<article>
				<ArticleHeader>
					<ArticleTitle>{t('title')}</ArticleTitle>
					<ArticleDescription>{t('intro')}</ArticleDescription>
					<ArticleMeta>
						<ArticleMetaItem>{t('updated')}</ArticleMetaItem>
					</ArticleMeta>
				</ArticleHeader>

				<ArticleBody>
					{sections.map((section) => (
						<section key={section}>
							<h2>{t(`sections.${section}.title`)}</h2>
							<p>{t(`sections.${section}.body`)}</p>
						</section>
					))}

					<section>
						<h2>{t('sections.contact.title')}</h2>
						<p>{t('sections.contact.body')}</p>
						<ul>
							<li>
								<strong>{companyInfo.companyName}</strong>
							</li>
							<li>
								<Link href={`mailto:${companyInfo.email}`}>
									{companyInfo.email}
								</Link>
							</li>
							<li>
								{t('sections.contact.vat')}: {companyInfo.vat}
							</li>
						</ul>
					</section>
				</ArticleBody>
			</article>
		</Section>
	)
}
