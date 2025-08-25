import { FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 mt-12 border-t border-gray-300 shadow-inner">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm md:text-base">
          © {new Date().getFullYear()} MiniShop. All rights reserved.
        </p>

        <div className="flex gap-4">
          <a
            href="#"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm md:text-base"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm md:text-base"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm md:text-base"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
