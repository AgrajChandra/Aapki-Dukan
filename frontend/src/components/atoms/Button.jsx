import clsx from 'clsx'

const base = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95'

const variants = {
  primary: 'bg-primary text-white hover:brightness-95 focus:ring-primary dark:bg-primary-600 dark:hover:bg-primary-700',
  secondary: 'bg-secondary text-white hover:brightness-95 focus:ring-secondary dark:bg-secondary-600 dark:hover:bg-secondary-700',
  outline: 'border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus:ring-neutral-400 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700',
}

export default function Button({ children, variant = 'primary', className, icon: Icon, ...props }) {
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {Icon ? <Icon size={18} /> : null}
      {children}
    </button>
  )
}


