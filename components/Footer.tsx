import Image from "next/image"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="h-52 secondary-bg text-white dark:bg-amber-200">
      <div className="max-w-screen-xl mx-auto h-full flex flex-col md:flex-row items-center justify-between px-6 py-8 ">
        
        {/* Logo / Site Name */}
        <div className="text-2xl font-bold mb-4 md:mb-0">
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <Image
              src="/logo-nsco.png" // replace with your actual path
              alt="NS & CO. Logo"
              width={160}
              height={10}
              className="h-10 w-auto"
            />
          </Link>
         
          {/* Contact Info */}
          <div className="mt-4 flex flex-col items-center text-center">
            <p className="text-sm font-semibold">Contact Us</p>
            <p className="text-sm">03-8893 0093</p>
          </div>
        </div>


        {/* Copyright */}
        <p className="text-sm mt-4 md:mt-0 ">
          © {new Date().getFullYear()} NS&CO. All rights reserved.
        </p>

      </div>
    </footer>

  )
}

export default Footer