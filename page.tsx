'use client'

import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { useShop } from '@/components/shop-provider'
import { StatusBadge } from '@/components/badges'
import { Modal, Field, inputClass } from '@/components/modal'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Sale } from '@/lib/types'

const STATUSES: Sale['status'][] = ['Paid', 'Pending', 'Refunded']

export default function SalesPage() {
  const { sales, addSale, products, customers } = useShop()
  const [open, setOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'All' | Sale['status']>(
    'All',
  )

  const filtered =
    statusFilter === 'All'
      ? sales
      : sales.filter((s) => s.status === statusFilter)

  const totals = useMemo(() => {
    const paid = sales
      .filter((s) => s.status === 'Paid')
      .reduce((sum, s) => sum + s.unitPrice * s.quantity, 0)
    const pending = sales
      .filter((s) => s.status === 'Pending')
      .reduce((sum, s) => sum + s.unitPrice * s.quantity, 0)
    const units = sales.reduce((sum, s) => sum + s.quantity, 0)
    return { paid, pending, units }
  }, [sales])

  return (
    <AppShell
      title="Sales"
      description="Track invoices, revenue, and order status."
      actions={
        <Button onClick={() => setOpen(true)} className="gap-2">
          <Plus className="size-4" />
          <span className="hidden sm:inline">Record sale</span>
        </Button>
      }
    >
      <div className="space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Paid revenue</p>
            <p className="mt-1 font-display text-2xl font-bold text-card-foreground">
              {formatCurrency(totals.paid)}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="mt-1 font-display text-2xl font-bold text-card-foreground">
              {formatCurrency(totals.pending)}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Units sold</p>
            <p className="mt-1 font-display text-2xl font-bold text-card-foreground">
              {totals.units}
            </p>
          </div>
        </div>

        {/* Status filter */}
        <div className="flex flex-wrap gap-2">
          {(['All', ...STATUSES] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={
                statusFilter === s
                  ? 'rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground'
                  : 'rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
              }
            >
              {s}
            </button>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Invoice</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 text-center font-medium">Qty</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Total</th>
                <th className="px-5 py-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-secondary/40">
                  <td className="px-5 py-3.5 font-medium text-card-foreground">
                    {s.invoice}
                  </td>
                  <td className="px-5 py-3.5 text-card-foreground">
                    {s.customerName}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">
                    {s.productLabel}
                  </td>
                  <td className="px-5 py-3.5 text-center text-muted-foreground">
                    {s.quantity}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">
                    {formatDate(s.date)}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-card-foreground">
                    {formatCurrency(s.unitPrice * s.quantity)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <StatusBadge status={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="space-y-3 md:hidden">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-card-foreground">
                    {s.invoice}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {s.customerName}
                  </p>
                </div>
                <StatusBadge status={s.status} />
              </div>
              <p className="mt-2 truncate text-sm text-muted-foreground">
                {s.productLabel} · Qty {s.quantity}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {formatDate(s.date)}
                </span>
                <span className="font-display font-bold text-card-foreground">
                  {formatCurrency(s.unitPrice * s.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            No sales for this filter yet.
          </div>
        )}
      </div>

      <RecordSaleModal
        open={open}
        onClose={() => setOpen(false)}
        onAdd={addSale}
        products={products}
        customers={customers}
      />
    </AppShell>
  )
}

function RecordSaleModal({
  open,
  onClose,
  onAdd,
  products,
  customers,
}: {
  open: boolean
  onClose: () => void
  onAdd: ReturnType<typeof useShop>['addSale']
  products: ReturnType<typeof useShop>['products']
  customers: ReturnType<typeof useShop>['customers']
}) {
  const [customerName, setCustomerName] = useState('')
  const [productId, setProductId] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [status, setStatus] = useState<Sale['status']>('Paid')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const product = products.find((p) => p.id === productId)
    if (!product || !customerName) return
    const qty = Math.max(1, Number(quantity) || 1)
    onAdd({
      customerName,
      productLabel: `${product.brand} ${product.model}`,
      quantity: qty,
      unitPrice: product.price,
      date: new Date().toISOString().slice(0, 10),
      status,
    })
    setCustomerName('')
    setProductId('')
    setQuantity('1')
    setStatus('Paid')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Record sale">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Customer">
          <select
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className={inputClass}
          >
            <option value="">Select a customer…</option>
            {customers.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Product">
          <select
            required
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className={inputClass}
          >
            <option value="">Select a product…</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} {p.model} — {formatCurrency(p.price)}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Quantity">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Sale['status'])}
              className={inputClass}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Record sale</Button>
        </div>
      </form>
    </Modal>
  )
}
