import * as Accordion from '@radix-ui/react-accordion';

const services = [
  {
    title: "Business Registration",
    detail: "We assist clients in registering their businesses efficiently and in full compliance with the latest legal requirements in Malaysia."
  },
  {
    title: "Manage Accounts & Personal Tax",
    detail: "At NSCO, we offer professional services to manage your business accounts and assist individuals in preparing and filing personal income tax returns, ensuring all allowable reliefs are applied correctly."
  },
  {
    title: "Business Advisory",
    detail: "NSCO provides business advisory services to help clients make better financial and strategic decisions. We guide businesses in solving problems and improving operations."
  },
  {
    title: "Seminar",
    detail: "NSCO organises an E-Invoice Seminar to help businesses understand the new e-invoicing system. This session is suitable for business owners, accountants, and anyone who wants to be prepared for LHDN’s e-invoice rollout."
  }
];

const values = [
  {
    title: "Professionalism",
    detail: "We act professionally, stay dedicated to quality, and give honest guidance to earn trust."
  },
  {
    title: "Commitment",
    detail: "Our team is driven to support SME growth by offering reliable and timely services."
  },
  {
    title: "Integrity",
    detail: "We uphold the principles of honesty and ethics in every action, ensuring that our clients' trust is always preserved."
  }
];

const Service = () => {
  return (
    <section
  id="purpose"
  className="bg-gray-100 min-h-screen flex flex-col pt-40"
  
>
  {/* Header Section */}
  <div
    className="w-full h-[300px] bg-cover bg-center"
    style={{
    backgroundImage: 'url(/img/home-2.png)',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
  }}
  >
    <div className="w-full h-full flex items-center justify-center">
      
    </div>
  </div>

  <div className="grid max-w-screen-xl px-4 py-8 mx-auto gap-8 lg:py-16 lg:grid-cols-12 w-full">
    {/* Text Content */}
    <div className="lg:col-span-8 bg-white/60 dark:bg-gray-800/60 p-8 rounded-lg shadow-lg">
      <h1 className="primary-color pb-5 text-2xl sm:text-3xl md:text-4xl font-bold">
        NSCO Purpose
      </h1>
      <p className="text-base sm:text-lg leading-relaxed">
        <strong>Align Business Strategy with Integrity</strong>. At NSCO, we help business owners align their goals with their values. We support them in managing day-to-day operations while upholding ethical standards.
      </p>
      <p className="text-base sm:text-lg leading-relaxed my-5">
        <strong>Build Responsible and Resilient Businesses</strong>. We help SMEs create structures that withstand pressure, adapt to change, and serve both commercial needs and long-term sustainability.
      </p>
      <p className="text-base sm:text-lg leading-relaxed">
        <strong>Simplify Corporate Services for Real-World Business Needs</strong>. We believe professional services should be practical and easy to understand. At NSCO, we provide clear and relevant solutions in accounting, taxation, company secretarial, and business advisory services.
      </p>
    </div>

    {/* Right Side / Image or Color Block */}
    <div className="lg:col-span-4">
      <img
        src="/img/hero-2.png"
        alt="NSCO"
        className="w-full h-full object-cover object-top rounded-lg shadow-lg"
      />
    </div>
  </div>

  {/* Main Content */}
  <div className="max-w-screen-xl mx-auto px-4 flex flex-col lg:flex-row gap-10 flex-1 py-5">
    {/* Text Content */}
    <div id="service" className="flex-1 text-black dark:text-white bg-white/60 dark:bg-gray-800/60 p-8 rounded-lg shadow-lg">
      <h2 className="primary-color pb-5 text-2xl sm:text-3xl md:text-4xl font-bold">Our Values</h2>
      <p className="text-base sm:text-lg leading-relaxed mb-5">
        In working with our clients, NSCO brings its core values to life. We remain professional in our conduct, committed in our service, practical in our approach, and honest in our feedback.
      </p>
    </div>

    {/* Accordion */}
    <div className="flex-1 w-full">
      <Accordion.Root type="single" collapsible className="w-full max-w-2xl mx-auto">
        {values.map((item, index) => (
          <Accordion.Item
            key={item.title}
            value={`item-${index + 1}`}
            className="group border-b border-gray-300 dark:border-gray-700"
          >
            <Accordion.Header>
              <Accordion.Trigger className="primary-color font-bold group flex items-center justify-between w-full text-left py-4 px-6 bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none">
                {item.title}
                <span className="ml-2 text-2xl">
                  <span className="group-data-[state=open]:hidden">+</span>
                  <span className="hidden group-data-[state=open]:inline">−</span>
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="p-6 bg-white dark:bg-gray-800 text-black dark:text-white">
              {item.detail}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </div>

  {/* Main Content */}
  <div className="max-w-screen-xl mx-auto px-4 flex flex-col lg:flex-row gap-10 flex-1 py-16">
    {/* Text Content */}
    <div className="flex-1 text-black dark:text-white bg-white/60 dark:bg-gray-800/60 p-8 rounded-lg shadow-lg">
      <h2 className="primary-color pb-5 text-2xl sm:text-3xl md:text-4xl font-bold">Our Services</h2>
      <p className="text-base sm:text-lg leading-relaxed mb-5">
        At NSCO, we help businesses identify their challenges clearly. We transform insights into practical solutions.
        Our services include Sdn Bhd registration, accounting and tax services, business advisory, and seminars.
      </p>
      <p className="text-base sm:text-lg">We do this across four key areas.</p>
    </div>

    {/* Accordion */}
    <div className="flex-1 w-full">
      <Accordion.Root type="single" collapsible className="w-full max-w-2xl mx-auto">
        {services.map((item, index) => (
          <Accordion.Item
            key={item.title}
            value={`item-${index + 1}`}
            className="group border-b border-gray-300 dark:border-gray-700"
          >
            <Accordion.Header>
              <Accordion.Trigger className="primary-color font-bold group flex items-center justify-between w-full text-left py-4 px-6 bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none">
                {item.title}
                <span className="ml-2 text-2xl">
                  <span className="group-data-[state=open]:hidden">+</span>
                  <span className="hidden group-data-[state=open]:inline">−</span>
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="p-6 bg-white dark:bg-gray-800 text-black dark:text-white">
              {item.detail}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </div>
</section>



  )
}

export default Service