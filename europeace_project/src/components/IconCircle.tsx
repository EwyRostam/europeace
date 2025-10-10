type Props = {
    children : React.ReactNode;
    onClick? : () => void;
    className? : string;
}

export default function IconCircle({className, children, onClick}: Props) {
  return (
    <span onClick={onClick} className={`cursor-pointer size-14 sm:size-16 md:size-18 flex items-center justify-center rounded-full border-2 border-black p-5 ${className}`}>
      {children}
    </span>
  );
}
