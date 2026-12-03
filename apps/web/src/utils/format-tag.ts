// Content tags are lowercase slugs; these need a spelling CSS capitalisation can't produce
const TAG_LABELS: Record<string, string> = {
	javascript: 'JavaScript',
}

export function formatTag(tag: string) {
	return TAG_LABELS[tag] ?? tag
}
