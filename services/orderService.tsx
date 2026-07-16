import { apiRequest } from "@/services/api";
import { BackendOrder, DeliveryOrder, OrderStatus } from "@/types";

interface OrdersResponse {
  ok: boolean;
  orders: BackendOrder[];
}

interface OrderResponse {
  ok: boolean;
  order: BackendOrder;
}

function getReferenceId(
  value?: string | { _id: string }
): string | undefined {
  if (!value) return undefined;
  return typeof value === "string" ? value : value._id;
}

export function normalizeOrder(order: BackendOrder): DeliveryOrder {
  return {
    id: order.folio,
    backendId: order._id,
    customer: order.customer,
    phone: order.phone,
    address: order.address,
    description: order.description,
    etaMinutes: order.etaMinutes ?? 0,
    status: order.status,
    priority: order.priority,
    courierId: getReferenceId(order.courierId),
    deviceId: getReferenceId(order.deviceId),
  };
}

export async function getOrders(): Promise<DeliveryOrder[]> {
  const response = await apiRequest<OrdersResponse>("/orders");
  return response.orders.map(normalizeOrder);
}

export async function updateOrderStatus(
  backendId: string,
  status: OrderStatus
): Promise<DeliveryOrder> {
  const response = await apiRequest<OrderResponse>(
    `/orders/${backendId}/status`,
    {
      method: "PUT",
      body: JSON.stringify({ status }),
    }
  );

  return normalizeOrder(response.order);
}
