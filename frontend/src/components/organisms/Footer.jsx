import Input from '../atoms/Input.jsx'
import Button from '../atoms/Button.jsx'

export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-white dark:bg-slate-900 dark:border-slate-700">
      <div className="container mx-auto grid gap-6 px-4 py-8 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-bold text-neutral-800 dark:text-slate-200">Aapki Dukan</h3>
          <p className="mt-2 text-sm text-neutral-600 dark:text-slate-400">Your one‑stop shop for everything.</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm text-neutral-700 dark:text-slate-300">
          <a className="hover:text-primary dark:hover:text-primary-400">About</a>
          <a className="hover:text-primary dark:hover:text-primary-400">Careers</a>
          <a className="hover:text-primary dark:hover:text-primary-400">Help</a>
          <a className="hover:text-primary dark:hover:text-primary-400">Contact</a>
        </nav>
      </div>
      <div className="border-t py-4 text-center text-xs text-neutral-500 dark:text-slate-400 dark:border-slate-700">© {new Date().getFullYear()} Mini Amazon. All rights reserved.</div>
    </footer>
  )
}


