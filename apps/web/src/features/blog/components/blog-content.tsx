import type * as React from 'react'
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbSeparator,
	BreadcrumbPage,
} from '@nerdfish/react/breadcrumb'
import { type Post } from 'content-collections'
import { env } from 'env'
import Link from 'next/link'

import { Section } from '@repo/design-system/components/section'
import { type Locale } from '@repo/i18n/types'
import { type BlogPosting, JsonLd, type WithContext } from '@repo/seo/json-ld'
import { author } from '@repo/seo/metadata'

import {
	ArticleBody,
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

function BlogContent({
	data,
	children,
	locale,
}: {
	data: Post
	children?: React.ReactNode
	locale: Locale
}) {
	const { title, date, excerpt, heroImg, body, imageBlur, category } = data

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
						<Breadcrumb className="mb-casual">
							<BreadcrumbList className="text-foreground-muted text-sm">
								<BreadcrumbItem>
									<BreadcrumbLink render={<Link href="/blog">Blog</Link>} />
								</BreadcrumbItem>
								<BreadcrumbSeparator />
								<BreadcrumbItem>
									<BreadcrumbPage className="line-clamp-1">
										{title}
									</BreadcrumbPage>
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
						<ArticleTitle>{title}</ArticleTitle>
						<ArticleDescription>{excerpt}</ArticleDescription>
						<ArticleMeta>
							{date ? (
								<ArticleMetaItem>
									<time dateTime={date}>{formatArticleDate(date, locale)}</time>
								</ArticleMetaItem>
							) : null}
							<ArticleMetaItem className="capitalize">
								{category}
							</ArticleMetaItem>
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
