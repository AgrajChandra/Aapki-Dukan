import { Fragment } from 'react'
import { Popover, Transition } from '@headlessui/react'
import { ShoppingCart, X } from 'lucide-react'
import { useCart } from '../../contexts/CartContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function CartPopover() {
  const { items, itemCount, removeFromCart, updateQuantity } = useCart()
  const navigate = useNavigate()

  return (
    <Popover className="relative">
      <Popover.Button className="relative p-2 text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400">
        <ShoppingCart size={20} />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
            {itemCount}
          </span>
        )}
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
        <Popover.Panel className="absolute right-0 z-10 mt-2 w-80 rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-slate-600 dark:bg-slate-800">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-slate-200">
                Shopping Cart ({itemCount})
              </h3>
              <Popover.Button>
                <X size={16} className="text-neutral-500 dark:text-slate-400" />
              </Popover.Button>
            </div>

            {items.length === 0 ? (
              <p className="text-neutral-500 dark:text-slate-400 text-center py-4">
                Your cart is empty
              </p>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {items.map((item) => {
                  const amount = Number(item.offerPrice ?? item.price ?? 0)
                  return (
                    <div key={item.id} className="flex items-center gap-3 p-2 rounded-lg bg-neutral-50 dark:bg-slate-700">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-neutral-800 dark:text-slate-200 truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-neutral-500 dark:text-slate-400">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-semibold text-primary dark:text-primary-400">
                          ₹{amount.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center text-xs hover:bg-neutral-300 dark:hover:bg-slate-500"
                        >
                          -
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, Math.min(10, item.quantity + 1))}
                          className="w-6 h-6 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center text-xs hover:bg-neutral-300 dark:hover:bg-slate-500"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}

            {items.length > 0 && (
              <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-slate-600">
                <button
                  onClick={() => {
                    navigate('/cart')
                    document.querySelector('[aria-expanded="true"]')?.click()
                  }}
                  className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors"
                >
                  View Cart
                </button>
              </div>
            )}
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  )
}
