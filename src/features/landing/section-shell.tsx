import type { ReactNode } from 'react';

type SectionShellProps = {
	id: string;
	children: ReactNode;
	className?: string;
};

export function SectionShell({ id, children, className }: SectionShellProps) {
	return (
		<section
			id={id}
			className={`scroll-mt-24 border-t border-base-content/10 px-6 py-24 md:py-32 ${className ?? ''}`}
		>
			<div className="mx-auto max-w-6xl">{children}</div>
		</section>
	);
}
