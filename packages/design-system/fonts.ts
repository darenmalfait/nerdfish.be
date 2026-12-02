import { GeistMono } from 'geist/font/mono'
import { Instrument_Serif } from 'next/font/google'
import localFont from 'next/font/local'

import { cn } from '@repo/lib/utils/class'

// Font files can be colocated inside of `pages`
const NebulaSans = localFont({
	src: [
		{
			path: './fonts/NebulaSans-Light.woff2',
			weight: '300',
			style: 'normal',
		},
		{
			path: './fonts/NebulaSans-Book.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: './fonts/NebulaSans-Medium.woff2',
			weight: '500',
			style: 'normal',
		},
		{
			path: './fonts/NebulaSans-Semibold.woff2',
			weight: '600',
			style: 'normal',
		},
		{
			path: './fonts/NebulaSans-Bold.woff2',
			weight: '700',
			style: 'normal',
		},
		{
			path: './fonts/NebulaSans-Black.woff2',
			weight: '900',
			style: 'normal',
		},
	],
	variable: '--font-nebula-sans',
})

// Only used for quotes: Nebula Sans has no italic, and a real italic serif reads warmer
// eslint-disable-next-line new-cap -- next/font loaders are functions named after the font
const InstrumentSerif = Instrument_Serif({
	weight: '400',
	style: 'italic',
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-instrument-serif',
})

export const fonts = cn(
	NebulaSans.variable,
	GeistMono.variable,
	InstrumentSerif.variable,
	'touch-manipulation font-sans antialiased',
)
