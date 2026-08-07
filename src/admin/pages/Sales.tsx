import { Button } from "@/components/ui/button";
import { useSales } from "../hooks/useSales";
import { useState } from "react";
import SaleDrawer from "../components/SaleDrawer";
import { createSale, getSales } from "../api/saleApi";
import type { Sale } from "../types/sale";
import SaleTable from "../components/SaleTable";
import SaleViewDrawer from "../components/SaleViewDrawer";
import StatCard from "../components/StatCard";

const Sales = () => {

    const {

        sales,

        loading,

    } = useSales();

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [

        selectedSale,

        setSelectedSale,

    ] = useState<Sale>();

    const [

        search,

        setSearch,

    ] = useState("");

    const [

        viewOpen,

        setViewOpen,

    ] = useState(false);

    const totalRevenue = sales.reduce(

        (sum, sale) =>

            sum + sale.totalAmount,

        0

    );

    const averageOrder = sales.length
        ? totalRevenue / sales.length
        : 0;

    return (

        <div>

            <div className="flex items-center justify-between mb-8">

                <div>

                    <h1 className="text-4xl font-bold">
                        Sales
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Record offline sales
                    </p>

                </div>

                <div className="relative mb-8">

                    <input

                        value={search}

                        onChange={(e) =>

                            setSearch(

                                e.target.value

                            )

                        }

                        placeholder="Search customer..."

                        className="
w-full
rounded-xl
border
p-3
"

                    />

                </div>

                <Button
                    onClick={() =>
                        setDrawerOpen(true)
                    }
                >
                    + New Sale
                </Button>

            </div>

            <div
                className="
grid
grid-cols-1
md:grid-cols-3
gap-5
mb-8
"
            >

                <StatCard

                    title="Revenue"

                    value={`₹${totalRevenue.toFixed(2)}`}

                />

                <StatCard

                    title="Sales"

                    value={sales.length}

                />

                <StatCard

                    title="Average Bill"

                    value={`₹${averageOrder.toFixed(2)}`}

                />

            </div>

            <SaleTable

                sales={

                    sales.filter(

                        sale =>

                            sale.customerName

                                .toLowerCase()

                                .includes(

                                    search.toLowerCase()

                                )

                    )

                }

                loading={loading}

                onView={(sale) => {

                    setSelectedSale(sale);

                    setViewOpen(true);

                }}

            />

            <SaleDrawer

                open={drawerOpen}

                onClose={() =>
                    setDrawerOpen(false)
                }

                onSave={getSales}

                createSale={createSale}

            />
            <SaleViewDrawer
                open={viewOpen}
                onClose={() => setViewOpen(false)}
                sale={selectedSale}
            />

        </div>




    );

};

export default Sales;