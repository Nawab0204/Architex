import React, { createContext, useContext, useEffect, useState, useTransition } from 'react';

interface NavigationContextType {
  currentPath: string;
  navigate: (path: string, replace?: boolean) => void;
  isPending: boolean;
}

const NavigationContext = createContext<NavigationContextType>({
  currentPath: '/',
  navigate: () => {},
  isPending: false,
});

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search + window.location.hash;
    }
    return '/';
  });
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handlePopState = () => {
      startTransition(() => {
        setCurrentPath(window.location.pathname + window.location.search + window.location.hash);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string, replace = false) => {
    if (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:')) {
      window.location.href = path;
      return;
    }

    const [pathAndSearch, hash] = path.split('#');

    if (typeof window !== 'undefined') {
      if (replace) {
        window.history.replaceState({}, '', path);
      } else if (path !== currentPath) {
        window.history.pushState({}, '', path);
      }

      startTransition(() => {
        setCurrentPath(path);
      });

      if (hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else if (pathAndSearch !== currentPath.split('#')[0] || replace) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <NavigationContext.Provider value={{ currentPath, navigate, isPending }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}

export function Link({
  href,
  children,
  className = '',
  id,
  target,
  onClick,
  ...props
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  target?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  [key: string]: unknown;
}) {
  const { navigate } = useNavigation();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (target === '_blank' || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      id={id}
      href={href}
      className={className}
      onClick={handleClick}
      target={target}
      {...props}
    >
      {children}
    </a>
  );
}
