import React, { createContext, useContext, useState } from 'react';

export interface Order {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'placed' | 'preparing' | 'on_the_way' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  orderDate: Date;
  estimatedDeliveryTime?: Date;
  deliveryPartner?: {
    name: string;
    phone: string;
    rating: number;
  };
  type: 'delivery' | 'dine-in';
}

export interface Reservation {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  date: Date;
  time: string;
  guests: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  tableNumber?: string;
}

interface OrderContextType {
  orders: Order[];
  reservations: Reservation[];
  currentOrder: Order | null;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  setCurrentOrder: (order: Order | null) => void;
  addReservation: (reservation: Reservation) => void;
  cancelReservation: (id: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCurrentOrder(order);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
    if (currentOrder?.id === id) {
      setCurrentOrder((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const addReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  };

  const cancelReservation = (id: string) => {
    setReservations((prev) =>
      prev.map((res) => (res.id === id ? { ...res, status: 'cancelled' as const } : res))
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        reservations,
        currentOrder,
        addOrder,
        updateOrderStatus,
        setCurrentOrder,
        addReservation,
        cancelReservation,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
