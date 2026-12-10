import { env } from 'env'

import { getPosts } from '~/features/blog/api/get-posts'
import { getBlogPath } from '~/features/blog/utils/get-blog-path'
import { getProjects } from '~/features/work/api/get-projects'
import { getWorkPath } from '~/features/work/utils/get-work-path'

type LlmsEntry = {
	title: string
	summary: string
	href: string
}

const STATIC_PAGES: LlmsEntry[] = [
	{
		title: 'Home',
		summary:
			'Freelance web developer and designer in Harelbeke — websites, UX/UI, and web apps.',
		href: '/',
	},
	{
		title: 'About',
		summary:
			'Freelance web developer profile, toolbox, FAQ, and collaboration details.',
		href: '/about',
	},
	{
		title: 'Blog',
		summary: 'Web design and development articles, tips, and project stories.',
		href: '/blog',
	},
	{
		title: 'Work',
		summary: 'Portfolio of web design, branding, and open-source projects.',
		href: '/work',
	},
	{
		title: 'Contact',
		summary: 'Contact form and details for project enquiries.',
		href: '/contact',
	},
	{
		title: 'Privacy policy',
		summary: 'How personal data is collected and processed on this site.',
		href: '/privacy',
	},
	{
		title: 'How I use AI',
		summary:
			'Which AI tools are used to build websites, how the work is checked, and how client data is handled.',
		href: '/ai',
	},
	{
		title: 'Websites',
		summary: 'Freelance website design and development services.',
		href: '/expertise/webdesign',
	},
	{
		title: 'UX/UI design',
		summary: 'User-centred interface design for web and apps.',
		href: '/expertise/uxui-design',
	},
	{
		title: 'Branding',
		summary: 'Brand identity and visual design services.',
		href: '/expertise/branding',
	},
	{
		title: '3D printing',
		summary: 'Custom 3D printing services in Harelbeke.',
		href: '/expertise/3d-printing',
	},
]

function formatEntry(baseUrl: string, { title, summary, href }: LlmsEntry) {
	const url = `${baseUrl}${href}`
	return `- [${title}](${url}): ${summary}`
}

export async function buildLlmsTxt(): Promise<string> {
	const baseUrl = env.NEXT_PUBLIC_URL
	const [posts, works] = await Promise.all([getPosts(), getProjects()])

	const lines = [
		'# nerdfish.be',
		'',
		`> ${baseUrl} — freelance web development and design by Daren Malfait (Harelbeke, Belgium).`,
		'',
		'## Pages',
		'',
		...STATIC_PAGES.map((entry) => formatEntry(baseUrl, entry)),
		'',
		'## Blog',
		'',
		...posts.map((post) =>
			formatEntry(baseUrl, {
				title: post.title,
				summary: post.excerpt,
				href: getBlogPath(post),
			}),
		),
		'',
		'## Work',
		'',
		...works.map((item) =>
			formatEntry(baseUrl, {
				title: item.title,
				summary: item.excerpt,
				href: getWorkPath(item),
			}),
		),
		'',
		'## Machine-readable',
		'',
		`- [Sitemap](${baseUrl}/sitemap.xml)`,
		`- [Robots](${baseUrl}/robots.txt)`,
		'',
	]

	return lines.join('\n')
}
