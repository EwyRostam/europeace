type Props = {
    onClick?: () => void;
    children: React.ReactNode;
    color: string;
    className?: string;
}



const baseStyles =
  "font-medium rounded-lg text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5 focus:outline-none transition-colors duration-200"

export default function Button({ onClick, children, color, className }: Props) {
    const bgColor = color === "green" ? "bg-primary"  : "bg-white";
    const textColor = color === "green" ? "text-white"  : "text-primary";
    return (
        <button onClick={onClick} type="button" className={`cursor-pointer ${textColor} ${baseStyles} ${bgColor} ${className}`}>
            {children}
        </button>
    )
}