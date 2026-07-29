import type { BackButtonProps } from "@/types"

export function BackButton({ href, onClick }: BackButtonProps) {
    if (href) {
        return (
            <a
                href={href}
                className="flex gap-2 items-center justify-center cursor-pointer w-fit"
            >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M12.5 15L7.5 10L12.5 5" stroke="primary-500" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-inter font-semibold text-sm line-height-130 text-primary-500">Voltar</span>
            </a>
        )
    }

    return (
        <button
            type="button"
            onClick={onClick}
            className="flex gap-2 items-center justify-center cursor-pointer w-fit"
        >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="primary-500" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-inter font-semibold text-sm line-height-130 text-primary-500">Voltar</span>
        </button>
    )
}
