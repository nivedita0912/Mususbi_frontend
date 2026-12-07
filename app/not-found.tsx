
// import Link from "next/link";

// export default function NotFound() {
//   return (
//     <main className="min-h-screen bg-[#070D1F] flex items-center justify-center px-6">
//       <div className="max-w-xl text-center">

//         <p className="text-[#04C26B] font-semibold tracking-[0.3em] uppercase mb-4">
//           Page Not Found
//         </p>

//         <h1 className="text-[120px] md:text-[180px] font-extrabold leading-none text-white">
//           404
//         </h1>

//         <h2 className="text-2xl md:text-3xl font-bold text-white mt-4">
//           Oops! Lost in Space?
//         </h2>

//         <p className="text-[#CDD5E6] mt-4 text-base md:text-lg leading-relaxed">
//           The page you're looking for might have been removed,
//           had its name changed, or is temporarily unavailable.
//         </p>

//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
//           <Link
//             href="/"
//             className="px-7 py-3 rounded-lg bg-[#04C26B] text-[#070D1F] font-semibold hover:bg-green-400 transition duration-300"
//           >
//             Back to Home
//           </Link>

//           <Link
//             href="/contact"
//             className="px-7 py-3 rounded-lg border border-[#131A30] text-white font-semibold hover:bg-[#0D1430] transition duration-300"
//           >
//             Contact Support
//           </Link>
//         </div>

//         <p className="text-gray-500 text-sm mt-12">
//           Error Code: 404 | Page Not Found
//         </p>

//       </div>
//     </main>
//   );
// }
import Link from 'next/link';
import { House } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Heading, Paragraph } from '@/components/ui/typography';

export default function NotFound() {
  // Fixed values for floating elements
  const floatingElements = [
    {
      left: '20%',
      top: '30%',
      background: 'hsl(120, 70%, 70%)',
    },
    {
      left: '80%',
      top: '10%',
      background: 'hsl(360, 70%, 70%)',
    },
  ];

  return (
    <div className="min-h-screen  flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Animated 404 numbers */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <div className="text-8xl font-bold dark:text-white text-gray-900">
            4
          </div>
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 bg-blue-500 rounded-full opacity-20 animate-ping" />
            <div className="absolute inset-0 bg-blue-500 rounded-full" />
            <div className="absolute inset-0 flex items-center justify-center text-white text-5xl font-bold">
              0
            </div>
          </div>
          <div className="text-8xl font-bold text-gray-900 dark:text-white">
            4
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <Heading level={3} color="dark">
            Oops! Page not found
          </Heading>
          <Paragraph color="dark" size="small" className="max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Don&apos;t worry though, you can find your way back home or
            try refreshing.
          </Paragraph>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Button variant="default" className="dark:border dark:bg-primary">
              <Link href="/" className="flex items-center">
                <House className="mr-2 h-4 w-4" />
                Go Home
              </Link>
            </Button>
          </div>
        </div>

        {/* Interactive floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingElements.map((element, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 rounded-full"
              style={{
                left: element.left,
                top: element.top,
                background: element.background,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
