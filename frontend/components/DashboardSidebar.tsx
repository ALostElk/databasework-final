'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardSidebar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;
    const linkStyle = (path) => ({
        padding: '0.8rem 1rem',
        borderRadius: '12px',
        color: isActive(path) ? 'white' : '#888',
        background: isActive(path) ? 'var(--primary)' : 'transparent',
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
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(10px)',
            zIndex: 50
        }}>
            <div style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                智信·<span style={{ color: 'var(--primary)' }}>工作台</span>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link href="/dashboard" style={linkStyle('/dashboard')}>智信工作台</Link>
                <Link href="/dashboard/projects" style={linkStyle('/dashboard/projects')}>文化创作</Link>
                <Link href="/dashboard/market" style={linkStyle('/dashboard/market')}>便民服务</Link>
                <Link href="/dashboard/knowledge" style={linkStyle('/dashboard/knowledge')}>政策知识库</Link>
                <Link href="/dashboard/agents" style={linkStyle('/dashboard/agents')}>治理助手</Link>
                <Link href="/dashboard/settings" style={linkStyle('/dashboard/settings')}>账户设置</Link>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>本月配额</div>
                    <div style={{ height: '6px', width: '100%', background: '#333', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '45%', background: 'linear-gradient(90deg, #d32f2f, #ffbd2e)' }}></div>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#ddd', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <span>450 / 1000</span>
                        <span>升级</span>
                    </div>
                </div>

                <Link href="/" style={{ display: 'block', marginTop: '1.5rem', color: '#666', fontSize: '0.9rem', textAlign: 'center' }}>退出登录</Link>
            </div>
        </aside>
    );
}
