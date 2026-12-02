'use client'

import { type ReactNode, useCallback } from 'react'

import {
	type Article,
	ArticleOverview,
	ArticleOverviewArticleCards,
	ArticleOverviewContentGrid,
	ArticleOverviewLoadMoreButton,
	ArticleOverviewIndexHeader,
	ArticlesOverviewEmptyState,
} from '@repo/design-system/components/article-overview'
import {
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { useLocale, useTranslations } from '@repo/i18n/client'

import { formatArticleDate } from '~/utils/format-article-date'
import { formatTag } from '~/utils/format-tag'

export interface WorkOverviewContentProps {
	children?: ReactNode
	searchEnabled?: boolean
	featuredEnabled?: boolean
	items: Article[]
	header?: {
		title?: string
		subtitle?: string
		link?: string
	} | null
	customFilterFunction?: (
		articles: Article[],
		searchString: string,
	) => Article[]
}

export function WorkOverviewContent({
	searchEnabled,
	featuredEnabled,
	items,
	header,
	children,
	customFilterFunction,
}: WorkOverviewContentProps) {
	const t = useTranslations('work.overview')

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
			formatTag={formatTag}
			cardImageVariant="framed"
			formatDate={formatDate}
			readMoreLabel={t('readMore')}
		>
			{searchEnabled ? (
				<ArticleOverviewIndexHeader
					title={header?.title}
					labels={{
						topics: t('filterByTopic'),
						allTopics: t('allTopics'),
						search: t('search'),
					}}
				/>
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
