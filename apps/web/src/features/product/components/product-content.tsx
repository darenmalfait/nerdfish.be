import { type ReactNode } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@nerdfish/react/avatar'
import { Button } from '@nerdfish/react/button'
import { Skeleton } from '@nerdfish/react/skeleton'
import { type Product } from 'content-collections'
import { ArrowUpRightIcon } from 'lucide-react'

import { Section } from '@repo/design-system/components/section'
import { GithubIcon } from '@repo/design-system/icons'

import {
	ArticleBody,
	ArticleBreadcrumb,
	ArticleDescription,
	ArticleHeader,
	ArticleMeta,
	ArticleTitle,
} from '~/components/article'
import { Body } from '~/components/body'
import { ImageGrid } from '~/components/image-grid'
import { Link } from '~/components/link'

type ProductContentLabels = {
	breadcrumb: string
	open: string
	source: string
}

function ProductLinkButton({
	href,
	variant,
	children,
}: {
	href?: string
	variant?: 'default' | 'secondary'
	children: ReactNode
}) {
	if (!href) return null

	return (
		<Button
			size="sm"
			variant={variant}
			className="group gap-best-friends rounded-full"
			render={<Link href={href}>{children}</Link>}
		/>
	)
}

export function ProductContent({
	product,
	labels,
}: {
	product: Product
	labels: ProductContentLabels
}) {
	const { title, description, icon, url, sourceUrl, body, images } = product

	return (
		<article>
			<Section>
				<ArticleHeader>
					<ArticleBreadcrumb
						parent={{ href: '/work', label: labels.breadcrumb }}
						current={title}
					/>
					<Avatar className="mb-casual rounded-base shadow-raised size-16 overflow-hidden">
						{/* Decorative: the title below already names the product */}
						<AvatarImage src={icon.src} alt="" className="object-cover" />
						<AvatarFallback>
							<Skeleton className="size-full" />
						</AvatarFallback>
					</Avatar>
					<ArticleTitle>{title}</ArticleTitle>
					<ArticleDescription>{description}</ArticleDescription>
					{url || sourceUrl ? (
						<ArticleMeta>
							<ProductLinkButton href={url}>
								{labels.open}
								<ArrowUpRightIcon className="group-hover:translate-x-bff group-hover:-translate-y-bff size-4 transition-transform motion-reduce:transition-none" />
							</ProductLinkButton>
							<ProductLinkButton href={sourceUrl} variant="secondary">
								<GithubIcon className="size-4" />
								{labels.source}
							</ProductLinkButton>
						</ArticleMeta>
					) : null}
				</ArticleHeader>

				<ArticleBody>
					<Body content={body} />
				</ArticleBody>

				{images?.length ? (
					<ImageGrid
						className="mt-acquaintances"
						items={images.map((image) => ({ image }))}
					/>
				) : null}
			</Section>
		</article>
	)
}
