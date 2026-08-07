import {
    useCallback,
    useEffect,
    useState,
} from "react";

import * as inventoryApi
    from "../api/inventoryApi";

import type {
    Inventory,
    InventoryHistory,
} from "../types/inventory";

export const useInventory = () => {

    const [
        inventory,
        setInventory,
    ] = useState<Inventory[]>([]);

    const [
        loading,
        setLoading,
    ] = useState(false);

    const [

        history,

        setHistory,

    ] = useState<InventoryHistory[]>([]);

    const fetchHistory = async () => {

        const data =
            await inventoryApi.getHistory();

        setHistory(data);

    };

    const fetchInventory =
        useCallback(async () => {

            try {

                setLoading(true);

                const data =
                    await inventoryApi.getInventory();

                setInventory(data);

            } finally {

                setLoading(false);

            }

        }, []);

    useEffect(() => {

        fetchInventory();

    }, [fetchInventory]);

    return {

        inventory,

        loading,

        fetchInventory,

        history,

        fetchHistory,
    };

};