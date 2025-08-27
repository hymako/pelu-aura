export function Button({ className="", variant="default", size="md", ...props }) {
  const base = "inline-flex items-center justify-center font-medium transition rounded-md";
  const variants = {
    default: "bg-black text-white hover:opacity-90",
    outline: "border border-neutral-300 text-neutral-800 hover:bg-neutral-50",
  };
  const sizes = {
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };
  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}
