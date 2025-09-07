
const Hero = () => {
  return (
    <section id="hero">
      
      <div className="w-full h-[500px] bg-cover bg-center" style={{
          backgroundImage: 'url(/img/home-1.png)',
          backgroundPosition: 'top', // or 'top' or 'center center'
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
      }}>
        {/* Optional overlay */}
        <div className="w-full h-full flex items-center justify-center">
          
        </div>
      </div>

      <div className="grid max-w-screen-xl px-4 py-8 mx-auto gap-8 lg:py-16 lg:grid-cols-12 w-full">
        {/* Text Content */}
        <div className="place-self-center  lg:col-span-7 bg-white/60 dark:bg-gray-800/60 p-8 rounded-lg shadow-lg">
          <h1 className="pb-5 text-2xl sm:text-3xl md:text-4xl font-bold primary-color">
            NSCO helps SME leaders build strong, transparent businesses through expert corporate services.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed">
            NSCO believes meaningful business transformation begins with clarity in structure and purpose. By supporting SMEs through corporate advisory, financial services, and governance tools, we help build businesses that are not only compliant but also capable of long-term growth.
          </p>
        </div>

        {/* Right Side / Image or Color Block */}
        <div className="lg:col-span-5">
          <img
            src="/img/hero-1.png"
            alt="NSCO"
            className="w-full h-full object-cover object-top rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero