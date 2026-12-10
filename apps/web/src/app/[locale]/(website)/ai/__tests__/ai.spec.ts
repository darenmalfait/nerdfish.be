import { expect } from '@playwright/test'

import { AI_NL_URL_PATTERN, AI_URL_PATTERN } from './ai.builders'
import { test } from './ai.fixture'

test.describe('User Story: The user wants to know how AI is used in the work', () => {
	test.describe('Given the user is on the home page', () => {
		test.beforeEach(async ({ aiPage }) => {
			await aiPage.goto('/')
		})

		test.describe('When the user clicks "How I use AI" in the footer', () => {
			test.beforeEach(async ({ aiPage }) => {
				await aiPage.clickFooterLink()
			})

			test('it should open the AI page', async ({ aiPage }) => {
				await expect(aiPage.page).toHaveURL(AI_URL_PATTERN)
				await expect(aiPage.getHeading('How I use AI')).toBeVisible()
			})
		})
	})

	test.describe('Given the user opens the Dutch AI page', () => {
		test.beforeEach(async ({ aiPage }) => {
			await aiPage.goto('/nl/ai')
		})

		test('it should show the page in Dutch', async ({ aiPage }) => {
			await expect(aiPage.page).toHaveURL(AI_NL_URL_PATTERN)
			await expect(aiPage.getHeading('Hoe ik AI gebruik')).toBeVisible()
		})
	})
})
