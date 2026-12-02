import type * as React from 'react'
import { type Post } from 'content-collections'
import { env } from 'env'

import { Section } from '@repo/design-system/components/section'
import { getTranslations } from '@repo/i18n/server'
import { type Locale } from '@repo/i18n/types'
import { type BlogPosting, JsonLd, type WithContext } from '@repo/seo/json-ld'
import { author } from '@repo/seo/metadata'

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
import { Body } from '~/components/body'
import { ImageCredit } from '~/components/image-credit'
import { formatArticleDate } from '~/utils/format-article-date'

import { getBlogPath } from '../utils/get-blog-path'

async function BlogContent({
	data,
	children,
	locale,
}: {
	data: Post
	children?: React.ReactNode
	locale: Locale
}) {
	const { title, date, excerpt, heroImg, body, imageBlur, category } = data
	const tCategories = await getTranslations('global.categories')

	const jsonLd: WithContext<BlogPosting> = {
		'@type': 'BlogPosting',
		'@context': 'https://schema.org',
		datePublished: new Date(date).toISOString(),
		description: excerpt,
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': new URL(getBlogPath(data), env.NEXT_PUBLIC_URL).toString(),
		},
		headline: title,
		image: {
			'@type': 'ImageObject',
			url: heroImg.src
				? new URL(heroImg.src, env.NEXT_PUBLIC_URL).toString()
				: undefined,
		},
		dateModified: new Date(date).toISOString(),
		inLanguage: locale,
		author: {
			'@type': 'Person',
			'@id': `${env.NEXT_PUBLIC_URL}/#person`,
			name: author.name,
			url: author.url?.toString(),
		},
		isAccessibleForFree: true,
	}

	return (
		<>
			<JsonLd code={jsonLd} />
			<article>
				<Section>
					<ArticleHeader>
						<ArticleBreadcrumb
							parent={{ href: '/blog', label: 'Blog' }}
							current={title}
						/>
						<ArticleTitle>{title}</ArticleTitle>
						<ArticleDescription>{excerpt}</ArticleDescription>
						<ArticleMeta>
							{date ? (
								<ArticleMetaItem>
									<time dateTime={date}>{formatArticleDate(date, locale)}</time>
								</ArticleMetaItem>
							) : null}
							<ArticleMetaItem>{tCategories(category)}</ArticleMetaItem>
						</ArticleMeta>
					</ArticleHeader>

					<ArticleImage
						src={heroImg.src}
						alt={heroImg.alt}
						blurDataURL={imageBlur}
					>
						{heroImg.credit ? <ImageCredit credit={heroImg.credit} /> : null}
					</ArticleImage>

					{body ? (
						<ArticleBody>
							<Body content={body} />
						</ArticleBody>
					) : null}
				</Section>
				{children}
			</article>
		</>
	)
}

export { BlogContent }
