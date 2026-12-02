// Rendered from the server layout's <head>: a <script> rendered by a client
// component never runs on the client and makes React 19 warn on every re-render.

export const COLOR_SCHEMES = new Set(['light', 'dark'])
export const DEFAULT_THEMES = ['light', 'dark']
export const DEFAULT_THEME = 'system'
export const MEDIA = '(prefers-color-scheme: dark)'
export const STORAGE_KEY = 'theme'

export function ThemeScript({
	forcedTheme,
	defaultTheme = DEFAULT_THEME,
	themes = DEFAULT_THEMES,
}: {
	forcedTheme?: string
	defaultTheme?: string
	themes?: string[]
}) {
	const isDefaultSystem = defaultTheme === 'system'

	// Code-golfing the amount of characters in the script
	const optimization = (() => {
		const removeClasses = `c.remove(${themes
			.map((t: string) => `'${t}'`)
			.join(',')})`

		return `var d=document.documentElement,c=d.classList;${removeClasses};`
	})()

	const fallbackColorScheme = (() => {
		const fallback = COLOR_SCHEMES.has(defaultTheme) ? defaultTheme : null

		if (fallback) {
			return `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${defaultTheme}'`
		}

		return `if(e==='light'||e==='dark')d.style.colorScheme=e`
	})()

	const updateDom = (name: string, literal = false, setColorScheme = true) => {
		const resolvedName = name
		const val = literal ? `${name}|| ''` : `'${resolvedName}'`
		let text = ''

		// MUCH faster to set colorScheme alongside HTML attribute/class
		// as it only incurs 1 style recalculation rather than 2
		// This can save over 250ms of work for pages with big DOM
		if (setColorScheme && !literal && COLOR_SCHEMES.has(name)) {
			text += `d.style.colorScheme = '${name}';`
		}

		if (literal || resolvedName) {
			text += `c.add(${val})`
		} else {
			text += 'null'
		}

		return text
	}

	const scriptSrc = (() => {
		if (forcedTheme) {
			return `!function(){${optimization}${updateDom(forcedTheme)}}()`
		}

		return `!function(){try{${optimization}var e=localStorage.getItem('${STORAGE_KEY}');if('system'===e||(!e&&${isDefaultSystem})){var t='${MEDIA}',m=window.matchMedia(t);if(m.media!==t||m.matches){${updateDom(
			'dark',
		)}}else{${updateDom('light')}}}else if(e)${updateDom('e', true)};${
			isDefaultSystem ? '' : `else{${updateDom(defaultTheme, false, false)}}`
		}${fallbackColorScheme}}catch(e){console.error(e.message);}}()`
	})()

	return <script dangerouslySetInnerHTML={{ __html: scriptSrc }} />
}
