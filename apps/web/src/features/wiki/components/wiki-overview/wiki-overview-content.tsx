'use client'

import { type ComponentProps, type ReactNode } from 'react'
import { Badge } from '@nerdfish/react/badge'
import { usePathname } from 'next/navigation'

import {
	ArticleCard,
	ArticleCardDescription,
	ArticleCardTitle,
	type ArticleCardTitleProps,
} from '@repo/design-system/components/article-card'
import {
	type Article,
	ArticleOverview,
	ArticleOverviewContentGrid,
	ArticleOverviewLoadMoreButton,
	ArticleOverviewIndexHeader,
	ArticlesOverviewEmptyState,
	getCardHeadingLevel,
	useArticleOverview,
} from '@repo/design-system/components/article-overview'
import {
	SectionHeader,
	SectionHeaderSubtitle,
	SectionHeaderTitle,
} from '@repo/design-system/components/section'
import { useTranslations } from '@repo/i18n/client'
import { cn } from '@repo/lib/utils/class'

import { Link } from '~/components/link'
import { formatTag } from '~/utils/format-tag'

function Tag({ tag }: { tag: string }) {
	const pathname = usePathname()

	return (
		<Link href={`${pathname}?search=${tag}`}>
			<Badge
				className="hover:bg-foreground hover:text-background capitalize"
				variant="muted"
			>
				{formatTag(tag)}
			</Badge>
		</Link>
	)
}

export interface ArticleCardTagsProps extends Omit<
	ComponentProps<'div'>,
	'children'
> {
	tags?: string[]
}

export function ArticleCardTags({
	className,
	tags,
	...props
}: ArticleCardTagsProps) {
	if (!tags) return null

	return (
		<div
			{...props}
			className={cn(
				'gap-best-friends mb-best-friends flex flex-wrap',
				className,
			)}
		>
			{tags.map((tag) => (
				<Tag key={tag} tag={tag} />
			))}
		</div>
	)
}

function WikiOverviewArticleCards() {
	const {
		state: { visibleArticles },
		meta: { searchEnabled },
	} = useArticleOverview()

	return visibleArticles.map((article) => (
		<WikiOverviewArticleCard
			key={article.id}
			article={article}
			headingLevel={getCardHeadingLevel(searchEnabled)}
		/>
	))
}

function WikiOverviewArticleCard({
	article,
	headingLevel,
}: {
	article: Article
	headingLevel: ArticleCardTitleProps['as']
}) {
	return (
		<li className="gap-best-friends mb-casual flex flex-col">
			<ArticleCardTags tags={article.tags} />
			<ArticleCard href={article.href} className="group/article-card">
				<ArticleCardTitle
					as={headingLevel}
					className="group-hover/article-card:text-accent line-clamp-2 max-w-3xl transition-colors"
				>
					{article.title}
				</ArticleCardTitle>
				<ArticleCardDescription className="line-clamp-3 max-w-3xl">
					{article.description}
				</ArticleCardDescription>
			</ArticleCard>
		</li>
	)
}

export interface WikiOverviewContentProps {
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

export function WikiOverviewContent({
	searchEnabled,
	featuredEnabled,
	items,
	header,
	children,
	customFilterFunction,
}: WikiOverviewContentProps) {
	const t = useTranslations('wiki.overview')

	return (
		<ArticleOverview
			allArticles={items}
			searchEnabled={searchEnabled}
			featuredArticleEnabled={featuredEnabled}
			customFilterFunction={customFilterFunction}
			formatTag={formatTag}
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
				<ArticleOverviewContentGrid maxColumns={1}>
					<ArticlesOverviewEmptyState />
					<WikiOverviewArticleCards />
				</ArticleOverviewContentGrid>
			)}

			<ArticleOverviewLoadMoreButton>
				{t('loadMore')}
			</ArticleOverviewLoadMoreButton>
		</ArticleOverview>
	)
}
