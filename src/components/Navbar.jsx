import Link from "next/link";

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-violet-500 px-8 py-4">
      <h1 className="text-2xl font-bold text-white">
        My Website
      </h1>

      <div className="flex gap-6">
        <Link
          href="/"
          className="text-white hover:text-gray-200"
        >
          Home
        </Link>

        <Link
          href="/about"
          className="text-white hover:text-gray-200"
        >
          About
        </Link>

        <Link
          href="/contact"
          className="text-white hover:text-gray-200"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;