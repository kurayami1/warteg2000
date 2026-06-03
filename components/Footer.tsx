import Image from "next/image";

const Footer = () => {
  return (
    <footer className="mt-20 border-t rounded-t-[100px] border-neutral-300 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-20">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Business Info */}
          <div>
            <h3 className="font-playfair text-2xl">
              WARTEG 2000
            </h3>

            <p className="mt-3 text-neutral-600">
              Affordable, delicious, and nutritious catering
              for family gatherings, celebrations, and local events.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">
              Contact
            </h4>

            <div className="space-y-3">
              <a
                href="https://www.google.com/maps/place/Monumen+Nasional/@-6.1753083,106.8271106,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f5d2e764b12d:0x3d2ad6e1e0e9bcc8!8m2!3d-6.1753083!4d106.8271106!16zL20vMDNxN2hz?entry=ttu&g_ep=EgoyMDI2MDUzMS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[var(--secondary)]"
              >
                <Image
                  src="/icons/pin.svg"
                  alt="Location"
                  width={18}
                  height={18}
                />
                <span>Bekasi, Indonesia</span>
              </a>

              <a
                href="https://wa.me/085697704343"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-secondary"
              >
                <Image
                  src="/icons/whatsapp.svg"
                  alt="WhatsApp"
                  width={18}
                  height={18}
                />
                <span>+62 856 9770 4343</span>
              </a>

              <a
                href="mailto:hello@yourcatering.com"
                className="flex items-center gap-3 hover:text-secondary"
              >
                <Image
                  src="/icons/email.svg"
                  alt="Email"
                  width={18}
                  height={18}
                />
                <span>warteg2000@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-2">
              <li>
                <a
                  href="#OurVision"
                  className="hover:text-[var(--secondary)]"
                >
                  Our Vision
                </a>
              </li>

              <li>
                <a
                  href="#FoodCarousel"
                  className="hover:text-[var(--secondary)]"
                >
                  Featured Dishes
                </a>
              </li>

              <li>
                <a
                  href="#Pricing"
                  className="hover:text-[var(--secondary)]"
                >
                  Pricing Packages
                </a>
              </li>

              <li>
                <a
                  href="#ContactUs"
                  className="hover:text-[var(--secondary)]"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 text-center">
                <a
                  href="#"
                  className=" underline hover:text-[var(--secondary)]"
                >
                  return to top
                </a>
         </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-neutral-200 pt-6 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} Warteg 2000. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;