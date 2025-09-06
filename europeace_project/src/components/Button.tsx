type Props = {
    // onClick: () => void;
    children: React.ReactNode;
    color: string;
}

// onClick,
// onClick={onClick}

export default function Button({ children, color }: Props) {
    const bgColor = color === "green" ? "bg-primary"  : "bg-white";
    const textColor = color === "green" ? "text-white"  : "text-primary";
    return (
        <button type="button" className={`${textColor} font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none ${bgColor}`}>
            {children}
        </button>
    )
}