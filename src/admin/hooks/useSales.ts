import { useCallback, useEffect, useState } from "react";
import * as saleApi from "../api/saleApi";
import type { CreateSaleRequest, Sale } from "../types/sale";

export const useSales = () => {

    const [sales, setSales] =
        useState<Sale[]>([]);

    const [loading, setLoading] =
        useState(false);

        const createSale = async (
    sale: CreateSaleRequest
) => {

    await saleApi.createSale(sale);

    await fetchSales();

};

    const fetchSales =
        useCallback(async () => {

            try {

                setLoading(true);

                const data =
                    await saleApi.getSales();

                setSales(data);

            } finally {

                setLoading(false);

            }

        }, []);

    useEffect(() => {

        fetchSales();

    }, [fetchSales]);

    return {

        sales,

        loading,

        fetchSales,

        createSale,

    };

};

