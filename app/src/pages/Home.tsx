import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth.tsx'
import api, { handleApiError } from '../services/api'
import { API_ENDPOINTS } from '../config/constants'

interface Product {
  id: string
  name: string
  price: number
  image: string
  stock: number
}

interface CartItem extends Product {
  quantity: number
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Breakfast')
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const categories = ['Breakfast', 'Milk', 'Coffe', 'Bread', 'Cake']

  useEffect(() => {
    fetchProducts()
  }, [activeCategory])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await api.get(`${API_ENDPOINTS.DASHBOARD}?category=${activeCategory}`)
      setProducts(response.data.products || [])
    } catch (err) {
      console.error(handleApiError(err))
    } finally {
      setLoading(false)
    }
  }

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id)
    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map((item) => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta)
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity }
      }
      return item
    }).filter(Boolean) as CartItem[])
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = 0.15

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-sidebar bg-white shadow-sidebar flex flex-col items-center py-6 space-y-4">
        <div className="w-14 h-14 rounded-full overflow-hidden mb-4">
          <img src={user?.avatar || '/avatar-placeholder.png'} alt="User" className="w-full h-full object-cover" />
        </div>

        {[
          { icon: '🛒', active: true },
          { icon: '⏸️', active: false },
          { icon: '🎯', active: false },
          { icon: '📦', active: false },
          { icon: '👥', active: false },
        ].map((item, idx) => (
          <button
            key={idx}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all ${
              item.active ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {item.icon}
          </button>
        ))}

        <div className="flex-1" />

        <button className="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-2xl">
          📋
        </button>
        <button className="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-2xl">
          📄
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <div className="bg-white px-8 py-4 flex items-center justify-between border-b">
          <div className="flex items-center space-x-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`nav-tab ${
                  activeCategory === cat ? 'nav-tab-active' : 'nav-tab-inactive'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C17A3A" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <button className="p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C17A3A" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <span className="font-medium">Search Menu</span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-card-sm mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
                </div>
              ))
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  className="card p-4 cursor-pointer"
                  onClick={() => addToCart(product)}
                >
                  <div className="relative mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-card-sm"
                    />
                    <span className="badge absolute top-2 left-2">
                      {product.stock} pieces left
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold">{product.price}$</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right Cart Sidebar */}
      <div className="w-cart-sidebar bg-white shadow-sidebar p-6 flex flex-col">
        <h2 className="text-xl font-semibold mb-6">Cart</h2>

        <div className="flex-1 overflow-y-auto space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="border-2 border-primary rounded-card-sm p-4">
              <div className="flex items-center space-x-3 mb-3">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                <span className="font-medium flex-1">{item.name}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <span className="font-semibold">{item.price * item.quantity}$</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total</span>
            <span className="font-bold">{total.toFixed(0)} $</span>
          </div>
          <div className="flex justify-between text-lg">
            <span className="text-text-secondary">Discount</span>
            <span className="text-text-secondary">{(discount * 100).toFixed(0)} %</span>
          </div>

          <div className="space-y-3">
            <button className="w-full py-3 bg-gray-400 text-white rounded-button font-medium flex items-center justify-center space-x-2">
              <span>💳</span>
              <span>Credit</span>
            </button>
            <button className="w-full py-3 bg-black text-white rounded-button font-medium flex items-center justify-center space-x-2">
              <span>💵</span>
              <span>Cash</span>
            </button>
          </div>

          <button className="btn-primary w-full text-lg">
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  )
}