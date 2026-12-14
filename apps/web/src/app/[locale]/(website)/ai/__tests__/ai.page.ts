import { BasePage, step } from 'playwright/utils/page-object'

export class AiPage extends BasePage {
	getFooterLink = () =>
		this.page.getByRole('contentinfo').getByRole('link', {
			name: 'How I use AI',
		})

	getHeading = (name: string) =>
		this.page.getByRole('heading', { level: 1, name })

	@step('Go to the AI page')
	async goto(path = '/ai') {
		await this.page.goto(path)
	}

	@step('Click the AI link in the footer')
	async clickFooterLink() {
		await this.getFooterLink().click()
	}
}
