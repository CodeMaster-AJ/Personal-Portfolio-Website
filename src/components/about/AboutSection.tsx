'use client';

import Image from "next/image";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";

const AboutSection = ({ id }: Readonly<{ id: string }>) => {
  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] dark:bg-grid-white/[0.1] bg-grid-white/[0.1] min-h-screen items-center justify-center relative overflow-hidden rounded-md"
      id={id}
    >
      <ConstrainedBox classNames="px-4 py-8 z-20 items-center justify-center">
        <div className="max-w-4xl w-full mx-auto">
          <div className="bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full filter blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400 rounded-full filter blur-3xl"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-300 rounded-full filter blur-2xl"></div>
            </div>
            
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-grid-white/[0.03] dark:bg-grid-white/[0.05]"></div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Image Section */}
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg">
                    <Image
                      src="/images/aj.png"
                      alt="Amandeep Singh Jadhav - AJ"
                      width={400}
                      height={400}
                      className="rounded-xl object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-[var(--textColor)]">
                  About Me
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-[var(--primaryColor)]">
                      🚀
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      Hey there! I'm <span className="text-yellow-500 font-semibold">Amandeep Singh Jadhav</span> (aka <span className="text-yellow-500 font-semibold">AJ</span>). Once a content creator with <span className="text-yellow-500 font-semibold">650K+ subscribers</span> on YouTube, I built a community through stories and creativity. Then came a turning point — I lost the platform that defined me, but that setback became my <span className="text-yellow-500 font-semibold">setup</span>. Today, I'm pursuing <span className="text-yellow-500 font-semibold">B.Tech (AI-ML)</span> at Akal University, learning to rebuild and rise. I'm passionate about turning ideas into <span className="text-yellow-500 font-semibold">meaningful impact</span>. Through every phase, I've kept evolving. <span className="text-yellow-500 font-semibold">Still learning. Still building. Still showing up.</span> This is me — <span className="text-yellow-500 font-semibold">AJ</span>. <span className="text-yellow-500 font-semibold">Unshaken, unapologetic, and always moving forward.</span>
                    </p>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8">
                  <a
                    href="/#contact"
                    className="inline-flex items-center px-6 py-3 bg-[var(--primaryColor)] text-white font-semibold rounded-lg hover:bg-[var(--secondaryColor)] transition-colors duration-300"
                  >
                    Let's Connect
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5-5m0 5h-2" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default AboutSection;
