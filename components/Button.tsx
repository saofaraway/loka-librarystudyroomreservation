interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
}

export default function Button({
  label,
  variant = "primary",
  onClick,
  disabled = false,
}: ButtonProps) {
  const baseStyle =
    "rounded-full px-4 py-2 text-xs font-medium transition-all duration-200";

  const variantStyle =
    variant === "primary"
      ? "bg-[#1f3d32] text-white hover:bg-[#173026]"
      : "border border-[#ddd5c7] bg-white text-[#3e443f] hover:bg-[#f4f0e7]";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variantStyle} ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      }`}
    >
      {label}
    </button>
  );
}