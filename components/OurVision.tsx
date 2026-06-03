import Image from "next/image";

const OurVision = () => {
  return (
    <section id="OurVision" className="w-full flex flex-col md:flex-row items-center justify-between gap-5 px-6 md:px-50 py-16">
      
      <div className="flex-1 space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair">
          Our Vision
        </h2>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
         Established at the beginning of the decade, our eatery has been committed to providing affordable, delicious, and nutritious meals.
         With a strong foundation now in place, our mission is to expand our reach and share our food with even more customers. Offering affordable catering alternative for small local gatherings and personal events.
        </p>
      </div>

      <div className=" flex-1 flex justify-center md:justify-end">
        <Image src="/images/chef.png" alt="chef" width={500} height={500} className="w-64 md:w-96 h-auto object-contain
         [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]
    [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
        />
      </div>

    </section>
  )
}

export default OurVision
