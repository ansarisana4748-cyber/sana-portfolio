import { cn } from '@/lib/utils'
import type { Sale } from '@/lib/types'

export function StockBadge({ stock }: { stock: number }) {
  const level =
    stock === 0 ? 'out' : stock <= 5 ? 'low' : stock <= 15 ? 'mid' : 'ok'
  const styles: Record<string, string> = {
    out: 'bg-destructive/12 text-destructive',
    low: 'bg-destructive/12 text-destructive',
    mid: 'bg-chart-3/15 text-chart-3',
    ok: 'bg-accent/15 text-accent',
  }
  const label =
    stock === 0
      ? 'Out of stock'
      : stock <= 5
        ? `Low · ${stock}`
        : `${stock} in stock`
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        styles[level],
      )}
    >
      {label}
    </span>
  )
}

export function StatusBadge({ status }: { status: Sale['status'] }) {
  const styles: Record<Sale['status'], string> = {
    Paid: 'bg-accent/15 text-accent',
    Pending: 'bg-chart-3/15 text-chart-3',
    Refunded: 'bg-destructive/12 text-destructive',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        styles[status],
      )}
    >
      {status}
    </span>
  )
}
