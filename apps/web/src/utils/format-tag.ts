// Content tags are lowercase slugs; these need a spelling CSS capitalisation can't produce
const TAG_LABELS: Record<string, string> = {
	cli: 'CLI',
	devops: 'DevOps',
	javascript: 'JavaScript',
	'raspberry-pi': 'Raspberry Pi',
	seo: 'SEO',
}

export function formatTag(tag: string) {
	return TAG_LABELS[tag] ?? tag
}
