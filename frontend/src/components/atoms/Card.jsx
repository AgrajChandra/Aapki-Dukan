import clsx from 'clsx'

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={clsx('rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800', className)}
      {...props}
    >
      {children}
    </div>
  )
}


