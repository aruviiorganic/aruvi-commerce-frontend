import api from "@/config/axios";
import type {
    Inventory,
    InventoryHistory,
    InventoryAdjustment,
} from "../types/inventory";

export const getInventory = async () => {

    const response =
        await api.get<Inventory[]>(
            "/admin/inventory"
        );

    return response.data;

};

export const getHistory = async () => {

    const response =
        await api.get<InventoryHistory[]>(
            "/admin/inventory/history"
        );

    return response.data;

};

export const adjustStock = async (
    request: InventoryAdjustment
) => {

    await api.post(
        "/admin/inventory/adjust",
        request
    );

};