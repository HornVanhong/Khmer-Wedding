import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './button.vue'
export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-espresso)] text-white shadow-sm hover:bg-[var(--color-champagne)]',
        destructive: 'bg-red-700 text-white shadow-sm hover:bg-red-800',
        outline: 'border border-[var(--color-sand)] bg-transparent hover:border-[var(--color-champagne)] hover:bg-white',
        secondary: 'bg-[var(--color-sand)] text-[var(--color-espresso)] hover:bg-[#ded0c0]',
        ghost: 'hover:bg-[var(--color-sand)]/60',
        link: 'text-[var(--color-champagne)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2.5',
        sm: 'h-9 rounded-sm px-3',
        lg: 'h-12 px-7',
        icon: 'size-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
