// Fixed UTC time zone so server and browser render the same day around midnight
export function formatArticleDate(date: string, locale: string) {
	return new Intl.DateTimeFormat(locale, {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(new Date(date))
}
