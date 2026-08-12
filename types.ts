export type Product = {
  id: string
  brand: string
  model: string
  price: number
  stock: number
  storage: string
  color: string
}

export type Customer = {
  id: string
  name: string
  phone: string
  email: string
  city: string
  purchases: number
}

export type Sale = {
  id: string
  invoice: string
  customerName: string
  productLabel: string
  quantity: number
  unitPrice: number
  date: string
  status: 'Paid' | 'Pending' | 'Refunded'
}
