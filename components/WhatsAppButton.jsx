import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "60184010700"; // Replace with your number (no + or spaces)
  const message = "Hello! NSCO"; // Prefilled message

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank"); // Opens in new tab
  };

  return (
    <button
      type="button"
      className="flex items-center gap-2 text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2 text-center cursor-pointer transition-colors duration-200"
      onClick={handleClick}
    >
      <FaWhatsapp size={20} />
      WhatsApp
    </button>
  );
}