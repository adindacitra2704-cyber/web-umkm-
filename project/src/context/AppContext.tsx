import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Transaction, Category } from '../types';
import { INITIAL_PRODUCTS, INITIAL_TRANSACTIONS } from '../data';

interface AppContextProps {
  products: Product[];
  cart: CartItem[];
  transactions: Transaction[];
  activeTab: 'home' | 'menu' | 'cart' | 'payment' | 'admin';
  adminSubTab: 'dashboard' | 'products' | 'stock' | 'transactions' | 'reports';
  activePaymentTransaction: Transaction | null;
  customerName: string;
  setCustomerName: (name: string) => void;
  setActiveTab: (tab: 'home' | 'menu' | 'cart' | 'payment' | 'admin') => void;
  setAdminSubTab: (tab: 'dashboard' | 'products' | 'stock' | 'transactions' | 'reports') => void;
  addToCart: (product: Product) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  createCheckoutTransaction: (customerName: string, discountAmount: number, discountCode: string) => Transaction;
  markTransactionPaid: (txId: string) => void;
  cancelTransaction: (txId: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateStock: (productId: string, stock: number) => void;
  updatePrice: (productId: string, price: number) => void;
  deleteProduct: (productId: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load products from localStorage or use initial
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('rmc_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // Load cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('rmc_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Load transactions
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('rmc_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'cart' | 'payment' | 'admin'>('home');
  const [adminSubTab, setAdminSubTab] = useState<'dashboard' | 'products' | 'stock' | 'transactions' | 'reports'>('dashboard');
  const [activePaymentTransaction, setActivePaymentTransaction] = useState<Transaction | null>(() => {
    const saved = localStorage.getItem('rmc_active_pay_tx');
    return saved ? JSON.parse(saved) : null;
  });

  const [customerName, setCustomerName] = useState('Pelanggan Setia');

  // Save state to localStorage on changes
  useEffect(() => {
    localStorage.setItem('rmc_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('rmc_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('rmc_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    if (activePaymentTransaction) {
      localStorage.setItem('rmc_active_pay_tx', JSON.stringify(activePaymentTransaction));
    } else {
      localStorage.removeItem('rmc_active_pay_tx');
    }
  }, [activePaymentTransaction]);

  // Actions
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const createCheckoutTransaction = (nameInput: string, discountAmount: number, discountCode: string) => {
    const finalName = nameInput.trim() || 'Pelanggan Setia';
    setCustomerName(finalName);
    
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const invoiceNo = `MOCH-${Math.floor(1000 + Math.random() * 9000)}`;
    const txId = `tx-${Date.now()}`;

    const newTx: Transaction = {
      id: txId,
      invoiceNo,
      customerName: finalName,
      items: cart.map((item) => ({
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      subtotal,
      discount: discountAmount,
      total: Math.max(0, subtotal - discountAmount),
      timestamp: new Date().toISOString(),
      status: 'pending',
      paymentMethod: 'QRIS',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setActivePaymentTransaction(newTx);
    return newTx;
  };

  const markTransactionPaid = (txId: string) => {
    // Update status in transactions
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id === txId) {
          return { ...tx, status: 'success' as const };
        }
        return tx;
      })
    );

    // If active transaction is this one, update it as well
    if (activePaymentTransaction && activePaymentTransaction.id === txId) {
      setActivePaymentTransaction({ ...activePaymentTransaction, status: 'success' });
    }

    // Reduce stocks of actual products
    const tx = transactions.find((t) => t.id === txId) || activePaymentTransaction;
    if (tx && tx.status !== 'success') {
      // Deduct stock
      setProducts((prevProducts) => {
        return prevProducts.map((p) => {
          // Find matching checkout item name
          const boughtItem = tx.items.find((item) => item.productName === p.name);
          if (boughtItem) {
            return { ...p, stock: Math.max(0, p.stock - boughtItem.quantity) };
          }
          return p;
        });
      });
    }

    // Clear cart on payment complete
    clearCart();
  };

  const cancelTransaction = (txId: string) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === txId ? { ...tx, status: 'failed' as const } : tx))
    );
    if (activePaymentTransaction && activePaymentTransaction.id === txId) {
      setActivePaymentTransaction(null);
    }
  };

  const addProduct = (p: Omit<Product, 'id'>) => {
    const newId = `${p.category.toLowerCase()}-${Date.now()}`;
    const newProduct: Product = {
      ...p,
      id: newId,
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateStock = (productId: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock } : p))
    );
  };

  const updatePrice = (productId: string, price: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price } : p))
    );
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        transactions,
        activeTab,
        adminSubTab,
        activePaymentTransaction,
        customerName,
        setCustomerName,
        setActiveTab,
        setAdminSubTab,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        createCheckoutTransaction,
        markTransactionPaid,
        cancelTransaction,
        addProduct,
        updateStock,
        updatePrice,
        deleteProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
