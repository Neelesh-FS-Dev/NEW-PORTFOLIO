import { NavLink, type NavLinkProps } from 'react-router';

type NavItemProps = Omit<NavLinkProps, 'className'> & {
  className?: string;
};

// Client-side link. The active link gets the `w--current` class from the current route.
export function NavItem({ className = '', ...props }: NavItemProps) {
  return (
    <NavLink
      {...props}
      className={({ isActive }) => (isActive ? `${className} w--current` : className)}
    />
  );
}
