const ContactUs = () => {
  return (
    <section id="ContactUs" className="mt-20 px-6 md:px-20">
      <div
        className="
          px-8
          py-12
          text-center
        "
      >
        <h2 className="font-playfair text-4xl md:text-5xl">
          Ready to Place Your Order?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg">
          For ordering or question, get in touch with us Via
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 md:flex-row">
          <a
            href="https://wa.me/085697704343"
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-full
              bg-primary
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              hover:scale-105
            "
          >
            WhatsApp
          </a>

          <a
            href="mailto:hello@yourcatering.com"
            className="
              rounded-full
              bg-secondary
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              hover:scale-105
            "
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;