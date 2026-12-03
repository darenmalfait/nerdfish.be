import { defineConfig } from '@content-collections/core'

import { posts } from './collections/blog'
import { products } from './collections/products'
import { projects } from './collections/projects'
import { testimonials } from './collections/testimonial'

export default defineConfig({
	content: [posts, testimonials, projects, products],
})
