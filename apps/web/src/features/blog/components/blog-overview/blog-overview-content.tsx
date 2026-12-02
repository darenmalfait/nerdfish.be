'use client'

import { type ReactNode, useCallback } from 'react'

import {
	type Article,
	ArticleOverview,
	ArticleOverviewArticleCards,
	ArticleOverviewContentGrid,
	ArticleOverviewLoadMoreButton,
	ArticleOverviewSearchInput,
	ArticleOverviewTopics,
	ArticlesOverviewEmptyState,
} from '@repo/design-system/components/article-overview'
import {
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { useLocale, useTranslations } from '@repo/i18n/client'

import { formatArticleDate } from '~/utils/format-article-date'

export interface BlogOverviewContentProps {
	searchEnabled?: boolean
	featuredEnabled?: boolean
	items: Article[]
	header?: {
		title?: string
		subtitle?: string
		link?: string
	} | null
	children?: ReactNode
	customFilterFunction?: (
		articles: Article[],
		searchString: string,
	) => Article[]
}

export function BlogOverviewContent({
	searchEnabled,
	featuredEnabled,
	items,
	header,
	children,
	customFilterFunction,
}: BlogOverviewContentProps) {
	const t = useTranslations('blog.overview')

	const locale = useLocale()
	const formatDate = useCallback(
		(date: string) => formatArticleDate(date, locale),
		[locale],
	)

	return (
		<ArticleOverview
			allArticles={items}
			searchEnabled={searchEnabled}
			featuredArticleEnabled={featuredEnabled}
			customFilterFunction={customFilterFunction}
			formatDate={formatDate}
			readMoreLabel={t('readMore')}
			readMoreAriaLabel={t('readMoreAbout', {
				title: header?.title ?? '',
			})}
		>
			{searchEnabled ? (
				<header className="mb-distant">
					<h1 className="text-foreground-muted mb-best-friends text-sm font-medium tracking-wider uppercase">
						{header?.title}
					</h1>
					<ArticleOverviewTopics
						label={t('filterByTopic')}
						allLabel={t('allTopics')}
						className="max-w-5xl"
					/>
					<ArticleOverviewSearchInput
						inputLabel={t('search')}
						className="mt-casual w-full max-w-xl"
					/>
				</header>
			) : (
				<SectionHeader
					cta={{
						title: t('seeAll'),
						url: header?.link ?? '',
					}}
				>
					<SectionHeaderTitle>{header?.title}</SectionHeaderTitle>
					<SectionHeaderSubtitle>
						{header?.subtitle ?? undefined}
					</SectionHeaderSubtitle>
				</SectionHeader>
			)}

			{children ?? (
				<ArticleOverviewContentGrid>
					<ArticlesOverviewEmptyState />
					<ArticleOverviewArticleCards />
				</ArticleOverviewContentGrid>
			)}

			<ArticleOverviewLoadMoreButton>
				{t('loadMore')}
			</ArticleOverviewLoadMoreButton>
		</ArticleOverview>
	)
}
