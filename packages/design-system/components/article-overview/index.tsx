'use client'

import { type ComponentProps, type ElementType } from 'react'
import { Button } from '@nerdfish/react/button'
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@nerdfish/react/empty'
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from '@nerdfish/react/input-group'
import { Toggle } from '@nerdfish/react/toggle'
import { NewspaperIcon, SearchIcon } from 'lucide-react'

import { nonNullable } from '@repo/lib/utils/array'
import { cn } from '@repo/lib/utils/class'

import {
	ArticleCard,
	ArticleCardContent,
	ArticleCardDate,
	ArticleCardDescription,
	ArticleCardImage,
	ArticleCardTitle,
} from '../article-card'

import {
	ArticleOverviewProvider,
	useArticleOverview,
} from './article-overview-provider'
import { type Article } from './types'

export { useArticleOverview }

export type * from './types'

export interface ArticleOverviewSearchInputProps extends ComponentProps<'label'> {
	inputLabel?: string
}

export function ArticleOverviewSearchInput({
	inputLabel,
	className,
	...props
}: ArticleOverviewSearchInputProps) {
	const {
		state: { filter },
		actions: { setFilter },
	} = useArticleOverview()

	return (
		<label className={cn('block', className)} {...props}>
			<span className="sr-only">{inputLabel ?? 'Search'}</span>

			<InputGroup>
				<InputGroupInput
					type="search"
					value={filter}
					onChange={(event) => {
						return setFilter(event.currentTarget.value.toLowerCase())
					}}
					className="border-border text-lg"
					name="q"
					placeholder={inputLabel ?? 'Search'}
					size="xl"
				/>
				<InputGroupAddon>
					<SearchIcon className="size-6" />
				</InputGroupAddon>
			</InputGroup>
		</label>
	)
}

function useArticleOverviewTags() {
	const {
		state: { articles, filter, tags },
		actions: { toggleFilter },
		meta: { searchEnabled, featuredArticleEnabled },
	} = useArticleOverview()

	const isSearching = filter.length > 0

	const enabledTags =
		isSearching || !featuredArticleEnabled
			? nonNullable([...new Set(articles.flatMap((article) => article.tags))])
			: tags

	const selectedTags = tags.filter((tag) =>
		filter.split(' ').some((term) => term.toLowerCase() === tag.toLowerCase()),
	)

	return { searchEnabled, tags, enabledTags, selectedTags, toggleFilter }
}

export interface ArticleOverviewTopicsProps extends ComponentProps<'div'> {
	label: string
	allLabel: string
}

// Topics as large words, like Craft's blog index; colour (not a fill) marks the selection
const TOPIC_CLASS_NAME =
	'text-foreground-muted hover:text-foreground data-pressed:text-foreground h-auto min-w-0 bg-transparent px-0 text-3xl font-medium tracking-tight capitalize hover:bg-transparent data-pressed:bg-transparent data-pressed:hover:bg-transparent md:text-4xl'

export function ArticleOverviewTopics({
	label,
	allLabel,
	className,
	...props
}: ArticleOverviewTopicsProps) {
	const {
		state: { filter },
		actions: { resetFilter },
		meta: { formatTag },
	} = useArticleOverview()
	const { searchEnabled, tags, enabledTags, selectedTags, toggleFilter } =
		useArticleOverviewTags()

	if (!searchEnabled || !tags.length) return null

	return (
		// A ToggleGroup owns its toggles' pressed state; these mirror the overview filter instead
		<div
			role="group"
			aria-label={label}
			className={cn('gap-x-casual gap-y-bff flex flex-wrap', className)}
			{...props}
		>
			<Toggle
				pressed={!filter}
				onPressedChange={() => void resetFilter()}
				className={TOPIC_CLASS_NAME}
			>
				{allLabel}
			</Toggle>
			{tags.map((tag) => {
				const isSelected = selectedTags.includes(tag)
				const isDisabled = !isSelected && !enabledTags.includes(tag)

				return (
					<Toggle
						key={tag}
						pressed={isSelected}
						disabled={isDisabled}
						onPressedChange={() => toggleFilter(tag)}
						className={TOPIC_CLASS_NAME}
					>
						{formatTag ? formatTag(tag) : tag}
					</Toggle>
				)
			})}
		</div>
	)
}

export interface ArticleOverviewIndexHeaderProps extends ComponentProps<'header'> {
	title?: string
	labels: {
		topics: string
		allTopics: string
		search: string
	}
}

export function ArticleOverviewIndexHeader({
	title,
	labels,
	className,
	...props
}: ArticleOverviewIndexHeaderProps) {
	return (
		<header className={cn('mb-distant', className)} {...props}>
			<h1 className="text-foreground-muted mb-best-friends text-sm font-medium tracking-wider uppercase">
				{title}
			</h1>
			<ArticleOverviewTopics
				label={labels.topics}
				allLabel={labels.allTopics}
				className="max-w-5xl"
			/>
			<ArticleOverviewSearchInput
				inputLabel={labels.search}
				className="mt-casual w-full max-w-xl"
			/>
		</header>
	)
}

export interface ArticleOverviewLoadMoreButtonProps extends ComponentProps<'div'> {
	children: string
}

export function ArticleOverviewLoadMoreButton({
	children,
	className,
	...props
}: ArticleOverviewLoadMoreButtonProps) {
	const {
		state: { hasMore },
		actions: { loadMore },
	} = useArticleOverview()

	if (!hasMore) return null

	return (
		<div
			className={cn('mt-distant flex w-full justify-center', className)}
			{...props}
		>
			<Button size="lg" variant="secondary" onClick={loadMore}>
				{children}
			</Button>
		</div>
	)
}

// Searchable overviews are index pages: their header owns the page h1, so
// cards are h2. Elsewhere the overview sits under a section h2.
export function getCardHeadingLevel(searchEnabled: boolean) {
	return searchEnabled ? 'h2' : 'h3'
}

// Overviews that format dates (blog) lead with the date; the rest (work) with the category
function ArticleCardKicker({ article }: { article: Article }) {
	const {
		meta: { formatDate },
	} = useArticleOverview()

	if (formatDate && article.date) {
		return (
			<ArticleCardDate>
				<time dateTime={article.date}>{formatDate(article.date)}</time>
			</ArticleCardDate>
		)
	}

	if (!article.category) return null

	return <ArticleCardDate>{article.category}</ArticleCardDate>
}

function FeaturedArticle() {
	const {
		state: { featuredArticle: article },
		meta: { readMoreLabel, searchEnabled, cardImageVariant },
	} = useArticleOverview()

	if (!article) return null

	return (
		<ArticleCard href={article.href} className="mb-acquaintances">
			<ArticleCardImage
				alt=""
				src={article.image?.src}
				readMoreLabel={readMoreLabel}
				base64Placeholder={article.base64Placeholder}
				variant={cardImageVariant}
				className="aspect-video md:aspect-21/9"
			/>
			<ArticleCardContent>
				<ArticleCardKicker article={article} />
				<ArticleCardTitle
					as={getCardHeadingLevel(searchEnabled)}
					className="line-clamp-none max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-4xl"
				>
					{article.title}
				</ArticleCardTitle>
				<ArticleCardDescription className="mt-friends max-w-2xl text-lg">
					{article.description}
				</ArticleCardDescription>
			</ArticleCardContent>
		</ArticleCard>
	)
}

export interface ArticleOverviewContentGridProps extends ComponentProps<'div'> {
	maxColumns?: number
}

export function ArticleOverviewContentGrid({
	children,
	maxColumns = 2,
	...props
}: ArticleOverviewContentGridProps) {
	return (
		<div {...props}>
			<FeaturedArticle />

			<ul
				className={cn(
					'gap-x-casual gap-y-acquaintances grid grid-cols-1',
					maxColumns > 1 && 'md:grid-cols-2',
					maxColumns > 2 && 'lg:grid-cols-3',
					maxColumns > 3 && 'xl:grid-cols-4',
				)}
			>
				{children}
			</ul>
		</div>
	)
}

export function ArticleOverviewArticleCards() {
	const {
		state: { visibleArticles },
		meta: { readMoreLabel, searchEnabled, cardImageVariant },
	} = useArticleOverview()

	return visibleArticles.map((article) => (
		<li key={article.id} className="col-span-1">
			<ArticleCard href={article.href}>
				<ArticleCardImage
					alt=""
					src={article.image?.src}
					readMoreLabel={readMoreLabel}
					base64Placeholder={article.base64Placeholder}
					variant={cardImageVariant}
				/>
				<ArticleCardContent>
					<ArticleCardKicker article={article} />
					<ArticleCardTitle as={getCardHeadingLevel(searchEnabled)}>
						{article.title}
					</ArticleCardTitle>
				</ArticleCardContent>
			</ArticleCard>
		</li>
	))
}

export interface ArticlesOverviewEmptyStateProps extends ComponentProps<'div'> {
	icon?: ElementType
	title?: string
	description?: string
	clearSearch?: string
}

export function ArticlesOverviewEmptyState({
	icon: Icon,
	title,
	description,
	clearSearch,
	className,
	...props
}: ArticlesOverviewEmptyStateProps) {
	const {
		state: { articles },
		actions: { resetFilter },
		meta: { searchEnabled },
	} = useArticleOverview()

	if (!searchEnabled) return null
	if (articles.length > 0) return null

	return (
		<div
			className={cn('pt-acquaintances col-span-full!', className)}
			{...props}
		>
			<Empty>
				<EmptyHeader>
					<EmptyMedia variant="icon">
						{Icon ? <Icon /> : <NewspaperIcon />}
					</EmptyMedia>
					<EmptyTitle role="heading" aria-level={2}>
						{title ?? 'No articles found'}
					</EmptyTitle>
					<EmptyDescription>
						{description ?? 'Try searching for something else.'}
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button onClick={resetFilter}>{clearSearch ?? 'Clear search'}</Button>
				</EmptyContent>
			</Empty>
		</div>
	)
}

export type ArticleOverviewProps = ComponentProps<
	typeof ArticleOverviewProvider
>

export function ArticleOverview({
	allArticles,
	customFilterFunction,
	searchEnabled,
	featuredArticleEnabled,
	children,
	...props
}: ArticleOverviewProps) {
	return (
		<ArticleOverviewProvider
			allArticles={allArticles}
			customFilterFunction={customFilterFunction}
			searchEnabled={searchEnabled}
			featuredArticleEnabled={featuredArticleEnabled}
			{...props}
		>
			{children}
		</ArticleOverviewProvider>
	)
}
