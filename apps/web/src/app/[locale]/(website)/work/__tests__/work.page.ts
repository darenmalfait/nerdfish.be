import { BasePage, step } from 'playwright/utils/page-object'

export class WorkPage extends BasePage {
	getPageHeading = () =>
		this.page.getByRole('heading', {
			level: 1,
			name: 'Projects',
		})
	getProjectLinks = () => this.page.locator('a[href^="/work/"]')

	@step('Go to the work page')
	async goto() {
		await this.page.goto('/work')
	}

	@step('Open the first project')
	async openFirstProject() {
		await this.getProjectLinks().first().click()
	}
}
