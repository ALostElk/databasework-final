'use client';

import { useState } from 'react';
import DashboardSidebar from '../../../components/DashboardSidebar';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('API Keys');
    const [copied, setCopied] = useState('');

    const handleCopy = (key: string) => {
        navigator.clipboard.writeText(key);
        setCopied(key);
        setTimeout(() => setCopied(''), 2000);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <h1 className="animate-fade-in" style={{ fontSize: '2rem', marginBottom: '2rem' }}>设置</h1>

                <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                    {['API Keys', 'Profile', 'Billing', 'Notifications'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                background: 'none',
                                border: 'none',
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : '2px solid transparent',
                                color: activeTab === tab ? 'white' : '#888',
                                padding: '0.5rem 1rem',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="card animate-fade-in delay-100">
                    {activeTab === 'API Keys' && (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <h3>活跃密钥</h3>
                                <button className="btn btn-primary">+ 新建密钥</button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { name: 'Default Project Key', key: 'sk-proj-********************a1b2' },
                                    { name: 'Test Environment', key: 'sk-test-********************c3d4' }
                                ].map(k => (
                                    <div key={k.key} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{k.name}</div>
                                            <div style={{ fontFamily: 'monospace', color: '#888', fontSize: '0.9rem' }}>{k.key}</div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button
                                                onClick={() => handleCopy(k.key)}
                                                className="btn btn-glass"
                                                style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                                            >
                                                {copied === k.key ? '已复制!' : '复制'}
                                            </button>
                                            <button className="btn btn-glass" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', color: '#ff0055', borderColor: 'rgba(255,0,85,0.3)' }}>撤销</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {activeTab === 'Profile' && (
                        <div style={{ maxWidth: '600px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(45deg, #eee, #999)' }}></div>
                                <button className="btn btn-glass">更换头像</button>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>显示名称</label>
                                    <input type="text" defaultValue="Creator User" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>邮箱地址</label>
                                    <input type="email" defaultValue="user@example.com" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white' }} />
                                </div>
                                <button className="btn btn-primary" style={{ width: 'fit-content', marginTop: '1rem' }}>保存更改</button>
                            </div>
                        </div>
                    )}

                    {(activeTab === 'Billing' || activeTab === 'Notifications') && (
                        <div style={{ padding: '3rem', textAlign: 'center', color: '#666' }}>
                            功能开发中...
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
