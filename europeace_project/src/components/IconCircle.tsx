type Props = {
    children: React.ReactNode;
}

export default function IconCircle({ children}: Props) {
  return (
    <span className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-400">
      {children}
    </span>
  );
}
