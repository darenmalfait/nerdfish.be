import { BasePage, step } from 'playwright/utils/page-object'

export class BlogPage extends BasePage {
	getPageHeading = () =>
		this.page.getByRole('heading', {
			level: 1,
			name: 'Blog',
		})
	getSearchInput = () => this.page.getByRole('searchbox')
	getPostLinks = () => this.page.locator('a[href^="/blog/"]')
	getEmptyState = () =>
		this.page.getByRole('heading', { name: 'No articles found' })

	@step('Go to the blog page')
	async goto() {
		await this.page.goto('/blog')
	}

	@step('Search the blog')
	async search(query: string) {
		await this.getSearchInput().fill(query)
	}

	@step('Open the first blog post')
	async openFirstPost() {
		await this.getPostLinks().first().click()
	}
}
