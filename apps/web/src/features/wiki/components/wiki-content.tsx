import { type Wiki } from 'content-collections'

import { Section } from '@repo/design-system/components/section'
import { getLocale } from '@repo/i18n/server'

import {
	ArticleBody,
	ArticleBreadcrumb,
	ArticleDescription,
	ArticleHeader,
	ArticleMeta,
	ArticleMetaItem,
	ArticleTitle,
} from '~/components/article'
import { Body } from '~/components/body'
import { formatArticleDate } from '~/utils/format-article-date'

async function WikiContent({ data }: { data: Wiki }) {
	const { title, excerpt, date, body } = data
	const locale = await getLocale()

	return (
		<article>
			<Section>
				<ArticleHeader>
					<ArticleBreadcrumb
						parent={{ href: '/wiki', label: 'Wiki' }}
						current={title}
					/>
					<ArticleTitle>{title}</ArticleTitle>
					<ArticleDescription>{excerpt}</ArticleDescription>
					{date ? (
						<ArticleMeta>
							<ArticleMetaItem>
								<time dateTime={date}>{formatArticleDate(date, locale)}</time>
							</ArticleMetaItem>
						</ArticleMeta>
					) : null}
				</ArticleHeader>

				{body ? (
					<ArticleBody>
						<Body content={body} />
					</ArticleBody>
				) : null}
			</Section>
		</article>
	)
}

export { WikiContent }
