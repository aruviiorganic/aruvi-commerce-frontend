import type { ReactNode } from "react";

interface Props {

    title: string;

    value: string | number;

    subtitle?: string;

    icon?: ReactNode;

}

const StatCard = ({
    title,
    value,
    subtitle,
    icon,
}: Props) => {

    return (

        <div
            className="
            rounded-2xl
            border
            bg-white
            p-6
            shadow-sm
            "
        >

            <div className="flex items-center justify-between gap-3">

                <p className="text-sm text-gray-500">

                    {title}

                </p>

                {icon}

            </div>

            <h2
                className="
                mt-3
                text-3xl
                font-bold
                text-green-700
                "
            >

                {value}

            </h2>

            {subtitle && (

                <p
                    className="
                    mt-2
                    text-sm
                    text-gray-400
                    "
                >

                    {subtitle}

                </p>

            )}

        </div>

    );

};

export default StatCard;