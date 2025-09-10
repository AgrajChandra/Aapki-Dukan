import { Fragment, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { useForm } from 'react-hook-form'
import { useProducts } from '../../contexts/ProductContext.jsx'

export default function ProductModal({ isOpen, onClose, productToEdit }) {
  const { addProduct, updateProduct } = useProducts()
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: '',
      category: '',
      description: '',
      price: '',
      discount: 0,
      stock: 0,
      imageUrl: '',
    }
  })

  useEffect(() => {
    if (productToEdit) {
      reset({
        name: productToEdit.name || '',
        category: productToEdit.category || '',
        description: productToEdit.description || '',
        price: productToEdit.offerPrice || productToEdit.price || '',
        discount: 0,
        stock: productToEdit.stock ?? 0,
        imageUrl: productToEdit.imageUrl || '',
      })
    } else {
      reset({ name: '', category: '', description: '', price: '', discount: 0, stock: 0, imageUrl: '' })
    }
  }, [productToEdit, reset])

  const onSubmit = (data) => {
    const numericPrice = Number(data.price) || 0
    const numericDiscount = Number(data.discount) || 0
    const finalPrice = Math.max(0, Math.round(numericPrice * (1 - numericDiscount / 100)))

    const payload = {
      name: data.name,
      category: data.category,
      description: data.description,
      price: numericPrice,
      offerPrice: finalPrice,
      stock: Number(data.stock) || 0,
      imageUrl: data.imageUrl,
    }

    if (productToEdit) {
      updateProduct(productToEdit.id, payload)
    } else {
      addProduct(payload)
    }
    onClose()
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100"
          leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100"
              leave="ease-in duration-150" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl border bg-white p-6 text-left align-middle shadow-xl transition-all dark:bg-slate-900 dark:border-slate-700">
                <Dialog.Title className="text-lg font-medium text-neutral-800 dark:text-slate-200">
                  {productToEdit ? 'Edit Product' : 'Add New Product'}
                </Dialog.Title>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Product Name</label>
                    <input className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('name', { required: true })} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">Name is required</p>}
                  </div>
                  <div>
                    <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Category</label>
                    <input className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('category')} />
                  </div>
                  <div>
                    <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Description</label>
                    <textarea rows={3} className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('description')} />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Price (₹)</label>
                      <input type="number" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('price', { required: true, min: 0 })} />
                      {errors.price && <p className="text-xs text-red-500 mt-1">Price is required</p>}
                    </div>
                    <div>
                      <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Discount (%)</label>
                      <input type="number" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('discount', { min: 0, max: 100 })} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Stock Quantity</label>
                      <input type="number" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('stock', { min: 0 })} />
                    </div>
                    <div>
                      <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Image URL</label>
                      <input className="w-full rounded-lg border px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200" {...register('imageUrl')} />
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-800">Cancel</button>
                    <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">{productToEdit ? 'Save Changes' : 'Add Product'}</button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}


