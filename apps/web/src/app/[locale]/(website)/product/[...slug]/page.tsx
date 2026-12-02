import { cache } from 'react'
import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getTranslations } from '@repo/i18n/server'
import { type Locale, type WithLocale } from '@repo/i18n/types'
import { pageParams } from '@repo/og-utils/zod-params'
import { createMetadata } from '@repo/seo/metadata'

import { getProduct } from '~/features/product/api/get-product'
import { ProductContent } from '~/features/product/components/product-content'
import { getProductPath } from '~/features/product/utils/get-product-path'
import { getSlugLanguageAlternates } from '~/utils/get-slug-language-alternates'

type PageProps = {
	params: Promise<WithLocale<{ slug: string[] }>>
}

const getPageData = cache(async function fetchPageData(
	slug: string,
	locale?: Locale,
) {
	const product = await getProduct({
		slug: decodeURIComponent(slug),
		locale,
	})

	if (!product) return notFound()

	return {
		product,
	}
})

export async function generateMetadata(
	props: PageProps,
): Promise<Metadata | undefined> {
	const { slug, locale } = await props.params
	const { product } = await getPageData(slug.join('/'), locale)
	const title = product.seo.title
	const languages = getSlugLanguageAlternates(product.slug, (code) =>
		getProductPath({ slug: product.slug, locale: code }),
	)

	return createMetadata({
		title,
		description: product.seo.description,
		image:
			product.seo.image ??
			`/api/og?${pageParams.toSearchString({
				heading: title,
			})}`,
		alternates: {
			canonical: product.seo.canonical ?? getProductPath(product),
			languages,
		},
		locale,
	})
}

export default async function ProductDetailPage(props: PageProps) {
	const { slug, locale } = await props.params

	const [{ product }, t, tNavigation] = await Promise.all([
		getPageData(slug.join('/'), locale),
		getTranslations('product.content'),
		getTranslations('global.navigation.main'),
	])

	return (
		<ProductContent
			product={product}
			labels={{
				breadcrumb: tNavigation('work.label'),
				open: t('open'),
				source: t('source'),
			}}
		/>
	)
}
