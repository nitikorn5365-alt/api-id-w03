import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
  <div className="flex flex-row justify-between items-center p-4 bg-blue-950">
  <div>Logo</div>
  <nav className="flex gap-4">
    <Link href="/" className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">Home</Link>
        <Link href="/bio" className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">RBRU</Link>
        <Link href="/Csit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">CSIT</Link>
        <Link href="/huro" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">HUSO</Link>
  </nav>
</div>
  );
}
