import { Link } from "react-router-dom";
import { MessageCircle, AtSign } from "lucide-react";
import Container from "./Container";
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_ENQUIRY_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from "@/config/site";

const Footer = () => {
  return (
    <footer className="border-t bg-[#F8FBF6] py-12">
      <Container>
        <div className="grid gap-10 text-center md:grid-cols-3 md:text-left">
          <div>
            <h3 className="text-xl font-bold text-green-800">
              Aruvi Organics
            </h3>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Pure cow ghee made fresh in small batches, wood-pressed
              coconut oil, groundnut oil and whole pepper.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Shop</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/shop" className="hover:text-green-700">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-green-700">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-green-700">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Contact</h4>
            <ul className="mt-3 space-y-3 text-sm text-gray-600">
              <li>
                <a
                  href={WHATSAPP_ENQUIRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-green-700"
                >
                  <MessageCircle className="h-4 w-4 text-green-700" />
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-green-700"
                >
                  <AtSign className="h-4 w-4 text-green-700" />
                  Instagram: {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          Orders are placed on WhatsApp. Delivery charge and payment will
          be confirmed on WhatsApp before dispatch.
        </p>
        <p className="mt-3 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Aruvi Organics. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
