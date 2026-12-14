import { BasePage, step } from 'playwright/utils/page-object'

import { INVALID_BLOG_POST_PATH } from './blog-detail.builders'

export class BlogDetailPage extends BasePage {
	getArticleHeading = () => this.page.getByRole('heading', { level: 1 })
	getBreadcrumbBlogLink = () =>
		this.page.locator('[data-slot="breadcrumb-link"]', { hasText: 'Blog' })
	getNotFoundHeading = () =>
		this.page.getByRole('heading', { level: 1, name: 'This page got fried.' })
	getRelatedPostLinks = () =>
		this.page
			.locator('article')
			.getByRole('list')
			.filter({ has: this.page.locator('a[href^="/blog/"]') })
			.last()
			.locator('a[href^="/blog/"]')
	getHeroPhotographerCreditLink = (name: string) =>
		this.page.locator('article').getByRole('link', { name })

	@step('Go to a blog post')
	async goto(path: string) {
		await this.page.goto(path)
	}

	@step('Go to a blog post that does not exist')
	async gotoInvalid(path = INVALID_BLOG_POST_PATH) {
		return this.page.goto(path)
	}
}
