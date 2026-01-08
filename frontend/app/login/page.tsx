'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // 模拟登录延迟
        setTimeout(() => {
            // 简单的模拟逻辑：用户名包含 'admin' 则视为管理员
            if (username.trim()) {
                const isAdmin = username.toLowerCase().includes('admin');
                const role = isAdmin ? 'ADMIN' : 'CREATOR';

                // 保存（模拟）会话
                localStorage.setItem('user_role', role);
                localStorage.setItem('user_name', username);

                // 路由跳转
                if (isAdmin) {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
            } else {
                setError('请输入用户名');
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="container" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="floating-orb" style={{ top: '-10%', left: '-10%', width: '600px', height: '600px', background: '#0070f3', opacity: 0.2 }}></div>
            <div className="floating-orb" style={{ bottom: '-10%', right: '-10%', width: '500px', height: '500px', background: '#ff0080', opacity: 0.2, animationDelay: '-3s' }}></div>

            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '3rem', backdropFilter: 'blur(20px)', background: 'rgba(20,20,20,0.6)', borderRadius: '24px', position: 'relative', zIndex: 10 }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                    登录 <span className="gradient-text">AIGen</span>
                </h2>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>用户名</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin / user"
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>提示: 输入&quot;admin&quot;进入管理后台</p>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>密码</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="任意密码..."
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                    </div>

                    {error && <p style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{error}</p>}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '1rem' }}
                        disabled={loading}
                    >
                        {loading ? '登录中...' : '立即登录'}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#888' }}>
                    <Link href="/" style={{ textDecoration: 'underline' }}>返回首页</Link>
                </div>
            </div>
        </div>
    );
}
