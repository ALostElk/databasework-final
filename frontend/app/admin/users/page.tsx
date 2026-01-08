'use client';

import { useState } from 'react';
import AdminSidebar from '../../../components/AdminSidebar';

export default function UsersPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [users, setUsers] = useState(
        [...Array(10)].map((_, i) => ({
            id: 1000 + i,
            username: `user_${1000 + i}`,
            email: `user${i}@example.com`,
            role: i === 1 ? 'ADMIN' : 'CREATOR',
            date: `2023-12-${10 + i}`,
            status: 'Active'
        }))
    );

    const filteredUsers = users.filter(u =>
        u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleStatus = (id: number) => {
        setUsers(prev => prev.map(u =>
            u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
        ));
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem' }}>用户管理</h1>
                    <input
                        type="text"
                        placeholder="搜索用户 ID, 名称或邮箱..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--glass-border)',
                            padding: '0.6rem 1rem',
                            borderRadius: '8px',
                            color: 'white',
                            width: '300px',
                            outline: 'none'
                        }}
                    />
                </header>

                <div className="card animate-fade-in delay-100" style={{ padding: 0 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>ID</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>用户名</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>邮箱</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>角色</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>注册时间</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>状态</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '1rem 1.5rem', color: '#666' }}>#{user.id}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{user.username}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#aaa' }}>{user.email}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '4px',
                                            background: user.role === 'ADMIN' ? 'rgba(255,0,128,0.2)' : 'rgba(255,255,255,0.1)',
                                            color: user.role === 'ADMIN' ? '#ff0080' : 'white',
                                            fontSize: '0.8rem'
                                        }}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#666' }}>{user.date}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{ color: user.status === 'Active' ? '#27c93f' : '#ff0055' }}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <button
                                            onClick={() => toggleStatus(user.id)}
                                            className="btn btn-glass"
                                            style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem', color: user.status === 'Active' ? '#ff0055' : '#27c93f' }}
                                        >
                                            {user.status === 'Active' ? 'Ban' : 'Unban'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
