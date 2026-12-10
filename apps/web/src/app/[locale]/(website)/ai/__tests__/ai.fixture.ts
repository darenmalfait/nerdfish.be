import { test as base } from '@playwright/test'

import { AiPage } from './ai.page'

export * from '@playwright/test'

export const test = base.extend<{ aiPage: AiPage }>({
	aiPage: async ({ page }, use) => {
		const aiPage = new AiPage(page)
		// eslint-disable-next-line react-hooks/rules-of-hooks -- not a hook
		await use(aiPage)
	},
})
