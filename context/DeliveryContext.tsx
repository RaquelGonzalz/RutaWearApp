import { useAuth } from "@/context/AuthContext";
import {
  getOrders,
  normalizeOrder,
  updateOrderStatus,
} from "@/services/orderService";
import { getSocket } from "@/services/socketService";
import { BackendOrder, DeliveryHistory, DeliveryOrder, OrderStatus } from "@/types";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface DeliveryContextValue {
  currentOrder: DeliveryOrder | null;
  pendingOrders: DeliveryOrder[];
  history: DeliveryHistory[];
  courierStatus: string;
  loadingOrders: boolean;
  orderError: string | null;
  setCourierStatus: (status: string) => void;
  refreshOrders: () => Promise<void>;
  updateCurrentOrderStatus: (status: OrderStatus) => Promise<boolean>;
}

const DeliveryContext = createContext<DeliveryContextValue | undefined>(
  undefined
);

export function DeliveryProvider({ children }: PropsWithChildren) {
  const { user, token } = useAuth();

  const [orders, setOrders] = useState<DeliveryOrder[]>([]);
  const [courierStatus, setCourierStatus] = useState("Disponible");
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const refreshOrders = useCallback(async () => {
    if (!token) {
      setOrders([]);
      return;
    }

    setLoadingOrders(true);
    setOrderError(null);

    try {
      const serverOrders = await getOrders();
      setOrders(serverOrders);
    } catch (error) {
      setOrderError(
        error instanceof Error
          ? error.message
          : "No fue posible obtener los pedidos."
      );
    } finally {
      setLoadingOrders(false);
    }
  }, [token]);

  useEffect(() => {
    void refreshOrders();
  }, [refreshOrders]);

  useEffect(() => {
    if (!token) return;

    const socket = getSocket();

    const handleCreated = (backendOrder: BackendOrder) => {
      const order = normalizeOrder(backendOrder);

      if (
        order.courierId &&
        user?.id &&
        order.courierId !== user.id
      ) {
        return;
      }

      setOrders((previous) => {
        const exists = previous.some(
          (item) => item.backendId === order.backendId
        );

        return exists
          ? previous.map((item) =>
              item.backendId === order.backendId ? order : item
            )
          : [order, ...previous];
      });
    };

    const handleUpdated = (backendOrder: BackendOrder) => {
      const order = normalizeOrder(backendOrder);

      setOrders((previous) =>
        previous.map((item) =>
          item.backendId === order.backendId ? order : item
        )
      );
    };

    socket.on("order:created", handleCreated);
    socket.on("order:updated", handleUpdated);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off("order:created", handleCreated);
      socket.off("order:updated", handleUpdated);
    };
  }, [token, user?.id]);

  const currentOrder =
    orders.find(
      (order) =>
        order.status !== "Entregado" &&
        order.status !== "No entregado"
    ) ?? null;

  const pendingOrders = orders.filter(
    (order) =>
      order.status !== "Entregado" &&
      order.status !== "No entregado"
  );

  const history = useMemo<DeliveryHistory[]>(
    () =>
      orders
        .filter((order) => order.status === "Entregado")
        .map((order) => ({
          id: order.id,
          address: order.address,
          completedAt: "Entrega registrada",
        })),
    [orders]
  );

  const updateCurrentOrderStatus = async (status: OrderStatus) => {
    if (!currentOrder) return false;

    setOrderError(null);

    try {
      const updated = await updateOrderStatus(
        currentOrder.backendId,
        status
      );

      setOrders((previous) =>
        previous.map((order) =>
          order.backendId === updated.backendId ? updated : order
        )
      );

      return true;
    } catch (error) {
      setOrderError(
        error instanceof Error
          ? error.message
          : "No fue posible actualizar el pedido."
      );

      return false;
    }
  };

  return (
    <DeliveryContext.Provider
      value={{
        currentOrder,
        pendingOrders,
        history,
        courierStatus,
        loadingOrders,
        orderError,
        setCourierStatus,
        refreshOrders,
        updateCurrentOrderStatus,
      }}
    >
      {children}
    </DeliveryContext.Provider>
  );
}

export function useDelivery() {
  const context = useContext(DeliveryContext);

  if (!context) {
    throw new Error(
      "useDelivery debe utilizarse dentro de DeliveryProvider"
    );
  }

  return context;
}
