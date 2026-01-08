'use client';

import { useState } from 'react';
import DashboardSidebar from '../../../components/DashboardSidebar';

export default function ProjectsPage() {
    const [filter, setFilter] = useState('全部');
    const [search, setSearch] = useState('');
    const projects = [
        { id: 1, name: '党史百年辉煌 (Video Script)', type: '文本', status: '进行中', lastEdited: '2小时前' },
        { id: 2, name: '社区网格化管理规范 v2.0', type: '文档', status: '已完成', lastEdited: '1天前' },
        { id: 3, name: '红色旅游宣传海报', type: '图像', status: '审核中', lastEdited: '3天前' },
        { id: 4, name: '民法典宣讲大纲', type: '文本', status: '草稿', lastEdited: '1周前' },
        { id: 5, name: '抗美援朝英雄谱系', type: '图像', status: '已完成', lastEdited: '2周前' },
        { id: 6, name: '政务大厅导览问答库', type: '代码', status: '进行中', lastEdited: '2天前' },
    ];

    const filteredProjects = projects.filter(p => {
        const matchesFilter = filter === '全部' || p.type === filter;
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem' }}>我的项目</h1>
                    <button className="btn btn-primary animate-fade-in">+ 新建项目</button>
                </header>

                <div className="card animate-fade-in delay-100" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {['全部', '文本', '图像', '代码', '文档'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '20px',
                                    border: 'none',
                                    background: filter === f ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                    color: filter === f ? 'white' : '#888',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <input
                        type="text"
                        placeholder="搜索项目..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--glass-border)',
                            padding: '0.6rem 1rem',
                            borderRadius: '8px',
                            color: 'white',
                            outline: 'none',
                            width: '250px'
                        }}
                    />
                </div>

                <div className="card animate-fade-in delay-200" style={{ padding: 0 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>ID</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>名称</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>类型</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>状态</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>上次编辑</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProjects.map(p => (
                                <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '1rem 1.5rem', color: '#666' }}>#{p.id}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{p.name}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#aaa' }}>{p.type}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '4px',
                                            fontSize: '0.8rem',
                                            background: p.status === 'Completed' ? 'rgba(39, 201, 63, 0.2)' :
                                                p.status === 'In Progress' ? 'rgba(0, 112, 243, 0.2)' :
                                                    'rgba(255,255,255,0.1)',
                                            color: p.status === 'Completed' ? '#27c93f' :
                                                p.status === 'In Progress' ? '#0070f3' :
                                                    'white'
                                        }}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#666' }}>{p.lastEdited}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <button className="btn btn-glass" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginRight: '0.5rem' }}>编辑</button>
                                        <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>⋮</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredProjects.length === 0 && (
                        <div style={{ padding: '3rem', textAlign: 'center', color: '#666' }}>
                            没有找到匹配的项目
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
