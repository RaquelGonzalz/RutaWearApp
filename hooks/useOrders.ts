import { useDelivery } from "@/context/DeliveryContext";

export function useOrders() {
  const { currentOrder, pendingOrders, updateCurrentOrderStatus } = useDelivery();
  return { currentOrder, pendingOrders, updateCurrentOrderStatus };
}
