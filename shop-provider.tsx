'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import type { Product, Customer, Sale } from '@/lib/types'
import {
  sampleProducts,
  sampleCustomers,
  sampleSales,
} from '@/lib/sample-data'

const DEMO_EMAIL = 'admin@cellhub.com'
const DEMO_PASSWORD = 'admin123'

type ShopContextValue = {
  user: string | null
  login: (email: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
  products: Product[]
  customers: Customer[]
  sales: Sale[]
  addProduct: (p: Omit<Product, 'id'>) => void
  addCustomer: (c: Omit<Customer, 'id' | 'purchases'>) => void
  addSale: (s: Omit<Sale, 'id' | 'invoice'>) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null)
  const [products, setProducts] = useState<Product[]>(sampleProducts)
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers)
  const [sales, setSales] = useState<Sale[]>(sampleSales)

  const login = useCallback((email: string, password: string) => {
    if (
      email.trim().toLowerCase() === DEMO_EMAIL &&
      password === DEMO_PASSWORD
    ) {
      setUser(email.trim().toLowerCase())
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password.' }
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const addProduct = useCallback((p: Omit<Product, 'id'>) => {
    setProducts((prev) => [{ ...p, id: `p${Date.now()}` }, ...prev])
  }, [])

  const addCustomer = useCallback(
    (c: Omit<Customer, 'id' | 'purchases'>) => {
      setCustomers((prev) => [
        { ...c, id: `c${Date.now()}`, purchases: 0 },
        ...prev,
      ])
    },
    [],
  )

  const addSale = useCallback((s: Omit<Sale, 'id' | 'invoice'>) => {
    setSales((prev) => [
      {
        ...s,
        id: `s${Date.now()}`,
        invoice: `INV-${1043 + prev.length}`,
      },
      ...prev,
    ])
  }, [])

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      products,
      customers,
      sales,
      addProduct,
      addCustomer,
      addSale,
    }),
    [
      user,
      login,
      logout,
      products,
      customers,
      sales,
      addProduct,
      addCustomer,
      addSale,
    ],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}
