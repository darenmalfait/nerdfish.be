import { Suspense } from 'react'
import { Skeleton } from '@nerdfish/react/skeleton'
import { type Project } from 'content-collections'

import {
	ArticleCard,
	ArticleCardContent,
	ArticleCardDate,
	ArticleCardImage,
	ArticleCardTitle,
} from '@repo/design-system/components/article-card'
import { ArticleOverviewContentGrid } from '@repo/design-system/components/article-overview'
import { getLocale, getTranslations } from '@repo/i18n/server'
import { type PartialDeep } from '@repo/lib/types'

import { NuqsProvider } from '~/providers/nuqs-provider'

import { getProjects } from '../../api/get-projects'
import { filterWork } from '../../utils/filter-work'
import { toArticleFromWork } from '../../utils/to-article-from-work'

import {
	WorkOverviewContent,
	type WorkOverviewContentProps,
} from './work-overview-content'
import { WorkOverviewContentSearchable } from './work-overview-content-searchable'

const SKELETON_KEYS = ['skeleton-1', 'skeleton-2']

function isSameItem(
	item: PartialDeep<Project>,
	relatedTo?: PartialDeep<Project>,
) {
	return item.slug === relatedTo?.slug
}

export interface WorkOverviewProps extends Omit<
	WorkOverviewContentProps,
	'items' | 'customFilterFunction'
> {
	relatedTo?: PartialDeep<Project>
	count?: number
	tags?: string[]
}

export async function WorkOverviewData({
	relatedTo,
	count,
	tags,
	...props
}: WorkOverviewProps) {
	const [locale, tCategories] = await Promise.all([
		getLocale(),
		getTranslations('global.categories'),
	])
	const localizedItems = await getProjects({ locale })

	const relatedItems =
		relatedTo &&
		localizedItems
			.toSorted((a, b) => {
				// I want to get the index of the previous item, to be the first item in the array
				const relatedToIndex =
					localizedItems.findIndex((post) => post.slug === relatedTo.slug) -
					(count ?? 0)

				if (relatedToIndex < 0) return 0

				const aIndex = localizedItems.indexOf(a)
				const bIndex = localizedItems.indexOf(b)

				// Adjust indices to start after relatedTo
				const adjustedAIndex =
					(aIndex - relatedToIndex - 1 + localizedItems.length) %
					localizedItems.length
				const adjustedBIndex =
					(bIndex - relatedToIndex - 1 + localizedItems.length) %
					localizedItems.length

				return adjustedAIndex - adjustedBIndex
			})
			.filter((post) => !isSameItem(post, relatedTo))
			.filter((post) => post.tags.some((tag) => relatedTo.tags?.includes(tag)))

	const works = relatedTo
		? relatedItems?.length
			? relatedItems
			: localizedItems.filter((post) => !isSameItem(post, relatedTo))
		: localizedItems.filter((post) => !isSameItem(post, relatedTo))

	const items = relatedTo ? works : filterWork(works, tags?.join(' ') ?? '')

	const limitedItems = count ? items.slice(0, count) : items
	// Cards lead with the category instead of the date: older projects shouldn't look dated
	const overviewItems = limitedItems.map((item) => ({
		...toArticleFromWork(item),
		category: tCategories(item.category),
	}))

	return props.searchEnabled ? (
		<WorkOverviewContentSearchable {...props} items={overviewItems} />
	) : (
		<WorkOverviewContent {...props} items={overviewItems} />
	)
}

export async function WorkOverview(props: WorkOverviewProps) {
	return (
		<NuqsProvider enabled={!!props.searchEnabled}>
			<Suspense
				fallback={
					<WorkOverviewContent {...props} items={[]}>
						{props.featuredEnabled ? (
							<Skeleton className="mb-acquaintances rounded-container aspect-video h-full" />
						) : null}
						<ArticleOverviewContentGrid>
							{SKELETON_KEYS.map((key) => (
								<li key={key} className="col-span-4">
									<ArticleCard>
										<ArticleCardImage alt="" variant="framed" />
										<ArticleCardContent>
											<ArticleCardDate className="w-24">
												<Skeleton />
											</ArticleCardDate>
											<ArticleCardTitle>
												<Skeleton count={2} />
											</ArticleCardTitle>
										</ArticleCardContent>
									</ArticleCard>
								</li>
							))}
						</ArticleOverviewContentGrid>
					</WorkOverviewContent>
				}
			>
				<WorkOverviewData {...props} />
			</Suspense>
		</NuqsProvider>
	)
}
