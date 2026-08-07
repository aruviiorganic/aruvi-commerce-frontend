import api from "@/config/axios";
import type { SalePage } from "../types/sale";

export const getSales = async () => {
    const response =
        await api.get<SalePage>("/admin/sales");

    return response.data.content;
};

import type {
    CreateSaleRequest,
} from "../types/sale";

export const createSale = async (
    sale: CreateSaleRequest
) => {

    const response =
        await api.post(
            "/admin/sales",
            sale
        );

    return response.data;

};