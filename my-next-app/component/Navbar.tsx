import Link from "next/link";

const navItems = [
  { label: "Events", href: "#events" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-black">
            N
          </div>
          <p>NextMeet</p>
        </Link>

        <ul>
          {navItems.map((item) => (
            <li key={item.label} className="list-none">
              <Link href={item.href} className="text-light-100 transition-colors hover:text-primary">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
