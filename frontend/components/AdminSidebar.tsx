'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;
    const linkStyle = (path) => ({
        padding: '0.8rem 1rem',
        borderRadius: '12px',
        color: isActive(path) ? 'white' : '#888',
        background: isActive(path) ? 'var(--surface)' : 'transparent',
        border: isActive(path) ? '1px solid var(--glass-border)' : '1px solid transparent',
        transition: '0.2s',
        display: 'block'
    });

    return (
        <aside style={{
            width: '240px',
            borderRight: '1px solid var(--glass-border)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            height: '100vh',
            background: 'rgba(20,20,20,0.5)',
            backdropFilter: 'blur(10px)',
            zIndex: 50
        }}>
            <div style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '3rem', paddingLeft: '0.5rem', color: '#fff' }}>
                智信·<span style={{ color: '#d32f2f' }}>治理后台</span>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link href="/admin" style={linkStyle('/admin')}>治理驾驶舱</Link>
                <Link href="/admin/users" style={linkStyle('/admin/users')}>人员档案</Link>
                <Link href="/admin/reviews" style={linkStyle('/admin/reviews')}>合规审查</Link>
                <Link href="/admin/logs" style={linkStyle('/admin/logs')}>安全审计</Link>
                <Link href="/admin/database" style={linkStyle('/admin/database')}>数据底座</Link>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <Link href="/" style={{ display: 'block', marginTop: '1.5rem', color: '#666', fontSize: '0.9rem', textAlign: 'center' }}>退出管理</Link>
            </div>
        </aside>
    );
}
