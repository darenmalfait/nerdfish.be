import { type ReactNode } from 'react'
import { Button } from '@nerdfish/react/button'
import { type Project } from 'content-collections'
import { ArrowUpRightIcon } from 'lucide-react'

import { Section } from '@repo/design-system/components/section'
import { getLocale, getTranslations } from '@repo/i18n/server'

import {
	ArticleBody,
	ArticleBreadcrumb,
	ArticleDescription,
	ArticleHeader,
	ArticleImage,
	ArticleMeta,
	ArticleMetaItem,
	ArticleTitle,
} from '~/components/article'
import { Link } from '~/components/link'
import { formatArticleDate } from '~/utils/format-article-date'

import { getWorkLayout } from '../utils/get-work-layout'

import { Body, type WorkBodyComponents as BodyComponents } from './work-body'

type WorkContentProps = {
	data: Project
	/** Lets the route inject other features' MDX blocks (e.g. Testimonials) without a cross-feature import. */
	bodyComponents?: BodyComponents
	children?: ReactNode
}

async function WorkContent({
	data,
	bodyComponents,
	children,
}: WorkContentProps) {
	const { title, excerpt, category, date, url, heroImg, summary, body } = data
	const [locale, t, tNavigation, tCategories] = await Promise.all([
		getLocale(),
		getTranslations('work.content'),
		getTranslations('global.navigation.main'),
		getTranslations('global.categories'),
	])

	// Web design cases show their screens in the body's image grids instead of a hero
	const hasHero = getWorkLayout(category) === 'hero'

	return (
		<article>
			<Section>
				<ArticleHeader>
					<ArticleBreadcrumb
						parent={{ href: '/work', label: tNavigation('work.label') }}
						current={title}
					/>
					<ArticleTitle>{title}</ArticleTitle>
					<ArticleDescription>{excerpt}</ArticleDescription>
					<ArticleMeta>
						<ArticleMetaItem>
							<time dateTime={date}>{formatArticleDate(date, locale)}</time>
						</ArticleMetaItem>
						<ArticleMetaItem>{tCategories(category)}</ArticleMetaItem>
						{url ? (
							<Button
								size="sm"
								className="group rounded-full"
								render={
									<Link href={url}>
										{t('visitWebsite')}
										<ArrowUpRightIcon className="group-hover:translate-x-bff group-hover:-translate-y-bff size-4 transition-transform motion-reduce:transition-none" />
									</Link>
								}
							/>
						) : null}
					</ArticleMeta>
				</ArticleHeader>

				{hasHero ? <ArticleImage src={heroImg.src} alt={heroImg.alt} /> : null}

				{summary ? (
					<ArticleBody>
						<Body content={summary} components={bodyComponents} />
					</ArticleBody>
				) : null}

				{body.length ? (
					<div className="mt-acquaintances gap-acquaintances md:gap-distant flex flex-col">
						<Body content={body} components={bodyComponents} />
					</div>
				) : null}
			</Section>
			{children}
		</article>
	)
}

export { WorkContent }
