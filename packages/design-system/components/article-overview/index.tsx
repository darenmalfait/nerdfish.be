'use client'

import { type ComponentProps, type ReactNode, type ElementType } from 'react'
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
import Image from 'next/image'

import { nonNullable } from '@repo/lib/utils/array'
import { cn } from '@repo/lib/utils/class'

import {
	ArticleCard,
	ArticleCardContent,
	ArticleCardDate,
	ArticleCardImage,
	ArticleCardTitle,
} from '../article-card'
import { getCategoryBackground } from '../category-indicator'
import {
	HighlightCard,
	HighlightCardCTA,
	HighlightCardCategory,
	HighlightCardContent,
	HighlightCardDescription,
	HighlightCardImage,
	HighlightCardTitle,
} from '../highlight-card'
import { TagFilter, TagFilterTitle } from '../tag-filter'

import {
	ArticleOverviewProvider,
	useArticleOverview,
} from './article-overview-provider'

export { useArticleOverview }
import { type Article } from './types'

export type * from './types'

export interface ArticleOverviewSearchProps extends ComponentProps<'div'> {
	children: ReactNode
}

export function ArticleOverviewSearch({
	children,
	className,
	...props
}: ArticleOverviewSearchProps) {
	const {
		meta: { searchEnabled },
	} = useArticleOverview()

	if (!searchEnabled) return null

	return (
		<div
			className={cn(
				'mb-distant gap-x-friends lg:pb-acquaintances relative mx-auto grid h-auto grid-cols-4 justify-center md:grid-cols-8 lg:mb-0 lg:grid-cols-12',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}

export interface ArticleOverviewSearchImageProps extends ComponentProps<'div'> {
	image?: Article['image'] | null
}

export function ArticleOverviewSearchImage({
	children,
	image,
	className,
	...props
}: ArticleOverviewSearchImageProps) {
	if (!image?.src) return null

	return (
		<div
			className={cn(
				'mb-casual px-casual col-span-full lg:col-span-5 lg:col-start-7 lg:mb-0',
				className,
			)}
			{...props}
		>
			<Image
				className="rounded-base"
				src={image.src}
				width={550}
				height={550}
				loading="eager"
				alt={image.alt ?? ''}
			/>
			{children}
		</div>
	)
}

export interface ArticleOverviewSearchContentProps extends ComponentProps<'div'> {
	inputLabel?: string
}

export function ArticleOverviewSearchContent({
	children,
	inputLabel,
	className,
	...props
}: ArticleOverviewSearchContentProps) {
	return (
		<div
			className={cn(
				'col-span-5 lg:row-start-1 lg:flex lg:h-full lg:flex-col',
				className,
			)}
			{...props}
		>
			<div className="flex flex-auto flex-col justify-center">
				{children}
				<ArticleOverviewSearchInput inputLabel={inputLabel} />
			</div>
		</div>
	)
}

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
						{tag}
					</Toggle>
				)
			})}
		</div>
	)
}

export interface ArticleOverviewFilterProps extends ComponentProps<'div'> {
	title?: string
}

export function ArticleOverviewFilter({
	children,
	className,
	title,
	...props
}: ArticleOverviewFilterProps) {
	const { searchEnabled, tags, enabledTags, selectedTags, toggleFilter } =
		useArticleOverviewTags()

	if (!searchEnabled) return null

	return (
		<div className={cn('mb-acquaintances', className)} {...props}>
			<TagFilter
				tags={tags}
				enabledTags={enabledTags}
				onToggleTag={toggleFilter}
				selectedTags={selectedTags}
			>
				<TagFilterTitle>{title ?? 'Filter articles by topic'}</TagFilterTitle>
			</TagFilter>
		</div>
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

function FeaturedArticle() {
	const {
		state: { featuredArticle: article },
		meta: { readMoreLabel, readMoreAriaLabel },
	} = useArticleOverview()

	if (!article) return null

	return (
		<HighlightCard
			className={cn(
				'mb-acquaintances',
				getCategoryBackground(article.category),
			)}
		>
			<HighlightCardContent>
				<HighlightCardCategory value={article.category} />
				<HighlightCardTitle>{article.title}</HighlightCardTitle>
				<HighlightCardDescription>
					{article.description}
				</HighlightCardDescription>
				<HighlightCardCTA href={article.href} aria-label={readMoreAriaLabel}>
					{readMoreLabel}
				</HighlightCardCTA>
			</HighlightCardContent>
			<HighlightCardImage
				src={article.image?.src}
				alt={article.image?.alt ?? article.title}
			/>
		</HighlightCard>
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
		meta: { readMoreLabel, formatDate },
	} = useArticleOverview()

	return visibleArticles.map((article) => (
		<li key={article.id} className="col-span-1">
			<ArticleCard href={article.href}>
				<ArticleCardImage
					alt=""
					src={article.image?.src}
					readMoreLabel={readMoreLabel}
					base64Placeholder={article.base64Placeholder}
				/>
				<ArticleCardContent>
					{article.date && formatDate ? (
						<ArticleCardDate>
							<time dateTime={article.date}>{formatDate(article.date)}</time>
						</ArticleCardDate>
					) : null}
					<ArticleCardTitle>{article.title}</ArticleCardTitle>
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
