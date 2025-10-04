type Props = {
    children : React.ReactNode;
    onClick? : () => void;
    className? : string;
}

export default function IconCircle({className, children, onClick}: Props) {
  return (
    <span onClick={onClick} className={`flex items-center justify-center size-20 rounded-full border-2 border-black p-5 ${className}`}>
      {children}
    </span>
  );
}
