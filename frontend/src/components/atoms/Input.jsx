import clsx from 'clsx'

export default function Input({ className, ...props }) {
  return (
    <input
      className={clsx(
        'w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 dark:placeholder-slate-400',
        className,
      )}
      {...props}
    />
  )
}


