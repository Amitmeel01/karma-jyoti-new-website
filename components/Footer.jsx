import Image from "next/image";
import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-100/70 py-16 px-6 md:px-12 w-full mt-12 rounded-t-[2rem]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {/* Column 1: About Us */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-full">
              <Image src="/images/logo.jpg" width={40} height={40} alt="Karma Jyoti" className="rounded-full" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-wider">KARMAJYOTI</h2>
          </div>
          <p className="text-sm leading-relaxed font-light">
            &quot;Karma Jyoti is an NGO founded and managed by Students and Scholars of Indian Institute of Technology (ISM), Dhanbad. We focus on spreading awareness, education and smile to the society 😊&quot;
          </p>
          <div className="mt-2">
            <h3 className="text-white font-semibold mb-2">Address</h3>
            <p className="text-sm font-light">Room No. 313, 3rd floor, SAC,<br/>IIT(ISM) Dhanbad, Jharkhand, 826004</p>
          </div>
        </div>

        {/* Column 2: Locate Us (The Google Map) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-white tracking-wide">Locate Us</h3>
          <div className="w-full h-[200px] rounded-xl overflow-hidden shadow-lg border border-teal-900">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.0335359100195!2d86.43483247479406!3d23.817406486201627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6bdc6d2ec5bd5%3A0x2bfd2c67332b57cb!2sKarma%20Jyoti!5e0!3m2!1sen!2sin!4v1722084823868!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Column 3: Social Links */}
        <div className="flex flex-col gap-4 lg:pl-12">
          <h3 className="text-xl font-semibold text-white tracking-wide">Connect With Us</h3>
          <ul className="flex flex-col gap-4 mt-2">
            <li>
              <Link href="https://www.facebook.com/karmajyoti20feb" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-white hover:translate-x-2 transition-all group">
                <div className="bg-teal-900 p-2 rounded-lg group-hover:bg-[#1877F2] transition-colors">
                  <Image src="/icons/facebook.png" width={30} height={30} alt="facebook" />
                </div>
                Facebook
              </Link>
            </li>
            <li>
              <Link href="https://www.instagram.com/karmajyoti_iitism/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-white hover:translate-x-2 transition-all group">
                <div className="bg-teal-900 p-2 rounded-lg group-hover:bg-[#E4405F] transition-colors">
                  <Image src="/icons/instagram.png" width={30} height={30} alt="instagram" />
                </div>
                Instagram
              </Link>
            </li>
            <li>
              <Link href="https://www.linkedin.com/company/karma-jyoti" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-white hover:translate-x-2 transition-all group">
                <div className="bg-teal-900 p-2 rounded-lg group-hover:bg-[#0A66C2] transition-colors">
                  <Image src="/icons/linkedin.png" width={30} height={30} alt="linkedin" />
                </div>
                LinkedIn
              </Link>
            </li>
          </ul>
        </div>
        
      </div>

      {/* Copyright Bar */}
      <div className="mt-16 pt-8 border-t border-teal-900 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-light">
        <p>© Copyright Karma Jyoti 2024</p>
        <p>Designed with ❤️ by Amit</p>
      </div>
    </footer>
  );
}

export default Footer;