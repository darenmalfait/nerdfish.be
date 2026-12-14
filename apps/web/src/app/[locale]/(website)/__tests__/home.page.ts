import AxeBuilder from '@axe-core/playwright'
import { type Page } from '@playwright/test'
import { BaseComponent, BasePage, step } from 'playwright/utils/page-object'

import { A11Y_TAGS, AXE_DISABLED_RULES } from './home.builders'

class ThemeSwitcherComponent extends BaseComponent {
	getLightThemeOption = () =>
		this.root.getByRole('radio', { name: 'Switch to Light theme' })
	getDarkThemeOption = () =>
		this.root.getByRole('radio', { name: 'Switch to Dark theme' })

	private async selectTheme(
		option: ReturnType<ThemeSwitcherComponent['getLightThemeOption']>,
	) {
		await option.waitFor({ state: 'visible' })

		if ((await option.getAttribute('aria-checked')) !== 'true') {
			await option.click()
		}
	}

	@step('Select the light theme')
	async selectLightTheme() {
		await this.selectTheme(this.getLightThemeOption())
	}

	@step('Select the dark theme')
	async selectDarkTheme() {
		await this.selectTheme(this.getDarkThemeOption())
	}
}

class MobileNavigationComponent extends BaseComponent {
	getHamburgerMenuButton = () => this.root

	getDrawer = () => this.root.page().getByRole('dialog')

	getNavLink = (name: string) =>
		this.getDrawer().getByRole('link', { name, exact: true })

	@step('Open the mobile menu')
	async openMenu() {
		await this.getHamburgerMenuButton().click()
		await this.getDrawer().waitFor({ state: 'visible' })
	}

	@step('Click a link in the mobile menu')
	async clickNavLink(name: string) {
		await this.openMenu()
		await this.getNavLink(name).click()
	}

	@step('Click an expertise link in the mobile menu')
	async clickExpertiseLink(name: string) {
		await this.openMenu()
		await this.getNavLink(name).click()
	}
}

class MainNavigationComponent extends BaseComponent {
	getNavLink = (name: string) =>
		this.root.getByRole('link', { name, exact: true })

	getExpertiseTrigger = () =>
		this.root.getByRole('button', { name: 'Expertise' })

	getSubMenuPanel = () =>
		this.root.page().locator('[data-slot="navigation-menu-content"]')

	getExpertiseLink = (name: string) =>
		this.getSubMenuPanel().getByRole('link', { name })

	@step('Open the expertise menu')
	async openExpertiseMenu() {
		const trigger = this.getExpertiseTrigger()
		const panel = this.getSubMenuPanel()

		await trigger.click()
		if (await panel.isVisible().catch(() => false)) return

		// Retry once — progressive enhancements must not remount this tree, but
		// a second click is cheap insurance if the first raced hydration.
		await trigger.click()
		await panel.waitFor({ state: 'visible' })
	}

	@step('Click a link in the main navigation')
	async clickNavLink(name: string) {
		await this.getNavLink(name).click()
	}

	@step('Click an expertise link in the main navigation')
	async clickExpertiseLink(name: string) {
		await this.getExpertiseLink(name).click()
	}
}

export class HomePage extends BasePage {
	readonly themeSwitcher: ThemeSwitcherComponent
	readonly navigation: {
		main: MainNavigationComponent
		mobile: MobileNavigationComponent
	}

	constructor(page: Page) {
		super(page)
		this.themeSwitcher = new ThemeSwitcherComponent(
			page.getByRole('radiogroup', { name: 'Change site color theme' }).first(),
		)
		this.navigation = {
			main: new MainNavigationComponent(
				page.getByRole('navigation', { name: 'main' }),
			),
			mobile: new MobileNavigationComponent(
				page.getByRole('button', { name: 'Open navigation menu' }),
			),
		}
	}

	getHeroHeading = () =>
		this.page.getByRole('heading', {
			level: 1,
			name: /web\s?developer/i,
		})

	@step('Go to the home page')
	async goto() {
		await this.page.goto('/')
	}

	@step('Run the accessibility scan')
	async getA11yViolations() {
		const a11yScanResults = await new AxeBuilder({ page: this.page })
			.withTags([...A11Y_TAGS])
			.disableRules([...AXE_DISABLED_RULES])
			.analyze()

		return a11yScanResults.violations
	}
}
