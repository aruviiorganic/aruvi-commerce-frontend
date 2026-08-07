

const statusStyles: Record<string, string> = {
    PENDING_PAYMENT:
        "bg-yellow-100 text-yellow-800",

    CONFIRMED:
        "bg-blue-100 text-blue-800",

    PACKED:
        "bg-purple-100 text-purple-800",

    SHIPPED:
        "bg-orange-100 text-orange-800",

    DELIVERED:
        "bg-green-100 text-green-800",

    CANCELLED:
        "bg-red-100 text-red-800",
};

interface Props {

    status: string;

}

const StatusBadge = ({
    status,
}: Props) => {

    return (

        <span

            className={`
rounded-full
px-3
py-1
text-xs
font-semibold
${statusStyles[status]}

`}

        >

           {(status ?? "UNKNOWN").replace("_", " ")}

        </span>

    );

};

export default StatusBadge;