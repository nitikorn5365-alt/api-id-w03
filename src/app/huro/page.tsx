import Image from "next/image";
import Link from "next/link";
import Huso from "@/components/huso";

export default function BioPage() {
  return (
    <div className="p-6">
      <h1 className="text-8xl font-bold text-center mb-6">HUSO</h1>

      <div className="flex flex-row justify-center gap-4 text-blue-600 mb-6">
        <Link href="/" className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">Home</Link>
        <Link href="/bio" className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">RBRU</Link>
        <Link href="/Csit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">CSIT</Link>
        <Link href="/huro" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">HUSO</Link>
      </div>

      <p className="text-center text-lg mb-4">HUSO LOGO</p>

      <div className="flex justify-center mb-6">
        <Image 
          src="/images/huso.png"
          alt="ตราคณะ"
          width={200}
          height={200}
          className="rounded-xl shadow-lg"
        />
      </div>

      <Huso className="text-center text-gray-600 mt-8" />
    </div>
  );
}
