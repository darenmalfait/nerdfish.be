import { BasePage } from 'playwright/utils/page-object'

export class AiPage extends BasePage {
	getFooterLink = () =>
		this.page.getByRole('contentinfo').getByRole('link', {
			name: 'How I use AI',
		})

	getHeading = (name: string) =>
		this.page.getByRole('heading', { level: 1, name })

	async goto(path = '/ai') {
		await this.page.goto(path)
	}

	async clickFooterLink() {
		await this.getFooterLink().click()
	}
}
