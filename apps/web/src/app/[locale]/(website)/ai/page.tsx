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

const SECTIONS = ['tools', 'mine', 'checks', 'data', 'withoutAi'] as const

type PageProps = {
	params: Promise<WithLocale>
}

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { locale } = await props.params
	const t = await getTranslations('aiUse.page')

	return createMetadata({
		title: t('_meta.title'),
		description: t('_meta.description'),
		alternates: {
			canonical: getPathname({ locale, href: '/ai' }),
			languages: getAlternateLanguages('/ai'),
		},
		locale,
		robots: { index: true, follow: true },
	})
}

export default async function AiUsePage(props: PageProps) {
	await props.params

	const t = await getTranslations('aiUse.page')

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
					{SECTIONS.map((section) => (
						<section key={section}>
							<h2>{t(`sections.${section}.title`)}</h2>
							<p>{t(`sections.${section}.body`)}</p>
						</section>
					))}

					<section>
						<h2>{t('sections.questions.title')}</h2>
						<p>
							{t('sections.questions.body')}{' '}
							<Link href={`mailto:${companyInfo.email}`}>
								{companyInfo.email}
							</Link>
						</p>
					</section>
				</ArticleBody>
			</article>
		</Section>
	)
}
