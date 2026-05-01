import { MoveRight } from "lucide-react";

export default function FAQItem({ title, content, isOpen, onClick }) {
  return (
    <div className="overflow-hidden border-b border-gray-200">
      
      {/* Question */}
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center py-5 text-left group"
      >
        <h4 className="text-xl sm:text-2xl uppercase! font-bold tracking-wide" data-aos="fade-right" data-aos-delay="200">{title}</h4>

        <MoveRight
          size={20}
          className={`transition-all duration-300 ${
            isOpen ? "rotate-45" : "rotate-0 group-hover:rotate-0"
          }`}
        />
      </button>

      {/* Answer */}
      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-40 py-3 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <p className="text-desc">
          {content}
        </p>
      </div>
    </div>
  );
}