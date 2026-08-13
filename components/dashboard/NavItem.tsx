interface NavItemProps {
  nav: { name: string; link: string };
}

const NavItem = ({ nav }: NavItemProps) => {
  return (
    <li className="mb-2 px-4 py-2 rounded bg-gray-900 hover:bg-gray-700">
      <a href={nav.link}>{nav.name}</a>
    </li>
  );
};

export default NavItem;
