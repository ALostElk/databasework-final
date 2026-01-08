'use client';

import { useState } from 'react';
import AdminSidebar from '../../../../components/AdminSidebar';
import Link from 'next/link';

export default function QueryPage() {
    const [query, setQuery] = useState('SELECT * FROM Users LIMIT 5;');
    const [results, setResults] = useState<any[] | null>(null);
    const [executing, setExecuting] = useState(false);
    const [error, setError] = useState('');

    const handleExecute = () => {
        setExecuting(true);
        setError('');
        setResults(null);

        // 模拟网络延迟
        setTimeout(() => {
            setExecuting(false);
            if (query.trim().toLowerCase().startsWith('select')) {
                // 模拟成功响应
                setResults([
                    { user_id: 1, username: 'admin_core', email: 'admin@gov.cn', role: 'SUPER_ADMIN', created_at: '2024-01-01 10:00:00' },
                    { user_id: 2, username: 'officer_zhang', email: 'zhang@community.gov', role: 'GRID_OFFICER', created_at: '2024-01-02 09:30:00' },
                    { user_id: 3, username: 'propaganda_dept', email: 'media@gov.cn', role: 'EDITOR', created_at: '2024-01-03 14:15:00' },
                ]);
            } else {
                // 模拟写入操作被拒绝的错误
                setError('错误: 安全策略拦截 - Web 控制台仅允许只读查询 (SELECT)。敏感数据变更请通过堡垒机操作。');
            }
        }, 800);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <Link href="/admin/database" style={{ color: '#888', textDecoration: 'none' }}>&larr; 返回</Link>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem', margin: 0 }}>SQL 交互控制台</h1>
                </div>

                <div className="card animate-fade-in delay-100" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '70vh' }}>
                    <div style={{ padding: '0.5rem 1rem', background: '#1a1a1a', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
                        </div>
                        <span style={{ color: '#666', fontSize: '0.8rem' }}>已连接: MySQL 8.0 @ localhost:3306</span>
                    </div>

                    <textarea
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{
                            width: '100%',
                            height: '200px',
                            background: '#0d0d0d',
                            border: 'none',
                            borderBottom: '1px solid #333',
                            color: '#d4d4d4',
                            fontFamily: 'Consolas, Monaco, monospace',
                            fontSize: '1rem',
                            padding: '1rem',
                            lineHeight: '1.5',
                            outline: 'none',
                            resize: 'none'
                        }}
                    />

                    <div style={{ padding: '1rem', background: '#111', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            onClick={handleExecute}
                            disabled={executing}
                            className="btn btn-primary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                opacity: executing ? 0.7 : 1,
                                cursor: executing ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {executing ? '正在执行...' : '▶ 运行查询'}
                        </button>
                    </div>

                    <div style={{ flex: 1, overflow: 'auto', background: '#111', padding: '1rem' }}>
                        {error && (
                            <div style={{ color: '#ff0055', fontFamily: 'monospace', padding: '1rem', background: 'rgba(255,0,85,0.1)', borderRadius: '8px' }}>
                                {error}
                            </div>
                        )}

                        {results && (
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid #333' }}>
                                        {Object.keys(results[0]).map(k => (
                                            <th key={k} style={{ padding: '0.5rem', color: '#888' }}>{k}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.map((row, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            {Object.values(row).map((val: any, j) => (
                                                <td key={j} style={{ padding: '0.5rem', color: '#ccc' }}>{val}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                        {!results && !error && !executing && (
                            <div style={{ color: '#555', textAlign: 'center', marginTop: '3rem' }}>
                                查询结果将显示在这里...
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
