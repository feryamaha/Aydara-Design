'use client'
import { ComponentProps } from 'react'
import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'

interface TabsProps extends ComponentProps<'div'> { }

export function Tabs({ className = '', ...props }: TabsProps) {
    return <div className='flex gap-[24px] border-b border-stroke-100' {...props} />
}

interface TabProps extends ComponentProps<'button'> {
    isActive: boolean
}

export function Tab({
    isActive,
    className = '',
    children,
    ...props
}: TabProps) {
    const classes = twMerge(
        clsx(
            'relative pb-[8px] text-sm font-medium border-b-2 border-transparent cursor-pointer transition-colors duration-200',
            isActive
                ? 'text-neutral-900 border-primary-500'
                : 'text-neutral-600 hover:text-neutral-900',
            className
        )
    )

    return (
        <button type="button" className={classes} {...props}>
            {children}
        </button>
    )
}