import Container from "./Container";
import logo from "@/assets/images/Aruvi_logo.png";

const Footer = () => {
  return (
    <footer className="border-t py-8">
      <Container>
          <img
            src={logo}
            className="h-16 mx-auto mb-4"
        />

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Aruvi Organics. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;