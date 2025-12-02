'use client';

import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(TextPlugin);

export default function Home() {
	const containerRef = useRef(null);
	const textRef = useRef(null);
	const paragraphRef = useRef(null);
	const linksRef = useRef(null);
	const [selectedMode, setSelectedMode] = useState('dark');
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		const tl = gsap.timeline();

		tl.from(containerRef.current, {
			duration: 1.5,
			opacity: 0,
			ease: 'power2.in',
		})
			.to(textRef.current, {
				duration: 1,
				text: 'Delta Team',
				ease: 'power2.out',
				stagger: 0.3,
				y: 0,
			})
			.to([paragraphRef.current, linksRef.current], {
				duration: 1,
				opacity: 1,
				y: 0,
				stagger: 0.3,
				ease: 'power2.out',
			});
	}, []);

	const handMode = () => {
		const html = document.getElementsByTagName('html');
		const currentMode = html[0].className;
		const modeBtn = document.getElementById('btn-mode');

		if (currentMode === 'dark') {
			html[0].className = 'light';
			setSelectedMode('light');
			setTheme('light');
		} else {
			html[0].className = 'dark';
			setSelectedMode('dark');
			setTheme('dark');
		}
	};

	return (
		<div ref={containerRef} className='flex min-h-screen flex-col items-center justify-center'>
			<button
				id='btn-mode'
				className='text-veryDarkBlueText bg-transparent hover:bg-transparent text-detail
       dark:bg-darkBlueElements dark:text-whiteText hover:opacity-80'
				onClick={handMode}
			>
				{selectedMode === 'dark' ? (
					<span className='flex flex-row items-center gap-3'>
						<Sun />
						Light Mode
					</span>
				) : (
					<span id='sunIcon' className='flex flex-row items-center gap-3'>
						<Moon />
						Dark Mode
					</span>
				)}
			</button>
			<h1 ref={textRef} className='text-6xl font-bold'></h1>
			<div className='mt-8 text-center'>
				<p ref={paragraphRef} className='opacity-0 translate-y-4 max-w-md text-lg leading-8'>
					I'm building Delta Team to solve Bussines problems.
				</p>
				<div ref={linksRef} className='opacity-0 translate-y-4 mt-4 space-x-4'>
					<a
						href='#'
						className='text-lg font-medium hover:underline text-blue-600 dark:text-blue-400'
					>
						Blog
					</a>
					<a
						href='#'
						className='text-lg font-medium hover:underline text-blue-600 dark:text-blue-400'
					>
						Projects
					</a>
				</div>
			</div>
		</div>
	);
}
