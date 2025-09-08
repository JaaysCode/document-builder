

import { usePathname } from 'next/navigation';

const navItems = [
    {
        label: 'INICIO',
        path: '/'
    },
    {
        label: 'DOCUMENTOS',
        path: '/documents'
    },
];

const Navbar = () => {
    const pathname = usePathname();

    return (
        <nav style={{ background: '#fff', borderBottom: '1px solid #eee', padding: '0 24px' }}>
            <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, justifyContent: 'center', alignItems: 'center' }}>
                {navItems.map((item) => {
                    const isActive = pathname === item.path || (item.path === '/' && pathname === '/');
                    return (
                        <li key={item.path} style={{ marginRight: '32px', position: 'relative', padding: '16px 0' }}>
                            <a
                                href={item.path}
                                style={{
                                    color: isActive ? 'black' : '#1A2341',
                                    fontWeight: isActive ? 'bold' : 'normal',
                                    fontSize: '18px',
                                    textDecoration: 'none',
                                    letterSpacing: '1px',
                                    transition: 'color 0.2s',
                                }}
                            >
                                {item.label}
                            </a>
                            {isActive && (
                                <span
                                    style={{
                                        position: 'absolute',
                                        left: 0,
                                        bottom: 0,
                                        width: '100%',
                                        height: '4px',
                                        background: '#00E6C0', // verde
                                        borderRadius: '2px',
                                    }}
                                />
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default Navbar;