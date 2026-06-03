import Image from "next/image";

const ContactBar = () => {
  return (
    <div className="contactbar">
  <div>
    <Image src="/icons/pin.svg" alt="location" width={10} height={10} className="w-6 h-6 md:w-10 md:h-10"/>

    <a
      href="https://www.google.com/maps/place/Monumen+Nasional/@-6.1753083,106.8271106,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f5d2e764b12d:0x3d2ad6e1e0e9bcc8!8m2!3d-6.1753083!4d106.8271106!16zL20vMDNxN2hz?entry=ttu&g_ep=EgoyMDI2MDUzMS4wIKXMDSoASAFQAw%3D%3D"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-[#ff6b6b] transition-colors duration-200"
    >
      Bekasi, Jawa Barat
    </a>
  </div>

  <div>
    <Image src="/icons/whatsapp.svg" alt="whatsapp"  width={10} height={10} className="w-6 h-6 md:w-10 md:h-10"/>

    <a
      href="https://wa.me/085697704343"
      target="_blank"
      className="hover:text-[#ff6b6b] transition-colors duration-200"
    >
      +62 856 9770 4343
    </a>
  </div>

  <div>
    <Image src="/icons/email.svg" alt="email" width={10} height={10} className="w-6 h-6 md:w-10 md:h-10"/>

    <a
      href="mailto:warteg2000@gmail.com"
      className="hover:text-[#ff6b6b] transition-colors duration-200"
    >
      Warteg2000@gmail.com
    </a>
  </div>
</div>
  )
}

export default ContactBar
