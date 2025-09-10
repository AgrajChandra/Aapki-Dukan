import { Fragment } from 'react'
import { Popover, Transition } from '@headlessui/react'
import { User, LogOut, Package, Bell } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function ProfileDropdown() {
  const { user, isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!isLoggedIn) {
    return (
      <button
        onClick={() => navigate('/')}
        className="p-2 text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400"
        aria-label="Login"
      >
        <User size={20} />
      </button>
    )
  }

  return (
    <Popover className="relative">
      <Popover.Button className="p-2 text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400">
        <User size={20} />
      </Popover.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Popover.Panel className="absolute right-0 z-10 mt-2 w-48 rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-slate-600 dark:bg-slate-800">
          <div className="p-2">
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-slate-600">
              <p className="text-sm font-medium text-neutral-800 dark:text-slate-200">
                {user?.name}
              </p>
              <p className="text-xs text-neutral-500 dark:text-slate-400">
                {user?.email}
              </p>
            </div>
            
            <div className="py-1">
              <button
                onClick={() => {
                  navigate('/profile')
                  document.querySelector('[aria-expanded="true"]')?.click()
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <User size={16} />
                Profile
              </button>
              
              <button
                onClick={() => {
                  navigate('/orders')
                  document.querySelector('[aria-expanded="true"]')?.click()
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <Package size={16} />
                Orders
              </button>
              
              <button
                onClick={() => {
                  navigate('/notifications')
                  document.querySelector('[aria-expanded="true"]')?.click()
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <Bell size={16} />
                Notifications
              </button>
              
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  )
}
