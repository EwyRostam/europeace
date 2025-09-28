type Props = {
    // onClick: () => void;
    children: React.ReactNode;
    color: string;
}

// onClick,
// onClick={onClick}
const baseStyles =
  "font-medium rounded-lg text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5 focus:outline-none transition-colors duration-200"

export default function Button({ children, color }: Props) {
    const bgColor = color === "green" ? "bg-primary"  : "bg-white";
    const textColor = color === "green" ? "text-white"  : "text-primary";
    return (
        <button type="button" className={`${textColor} ${baseStyles} ${bgColor}`}>
            {children}
        </button>
    )
}