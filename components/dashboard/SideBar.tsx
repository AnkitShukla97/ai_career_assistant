import NavItem from "./NavItem";
const navItems = [
  { name: "Dashboard", link: "/" },
  { name: "Analyze", link: "/analyze" },
  { name: "Interview", link: "/interview" },
  { name: "Applications", link: "/applications" },
];
const SideBar = () => {
  return (
    <nav className="w-64 h-screen bg-gray-800 text-white p-4">
      <ul>
        {navItems.map((nav) => (
          <NavItem key={nav.name} nav={nav} />
        ))}
      </ul>
    </nav>
  );
};

export default SideBar;
