'use client';

import AdminSidebar from '../../../../components/AdminSidebar';
import Link from 'next/link';

export default function TablesPage() {
    const tables = [
        { name: 'Users', rows: 1240, size: '2.4 MB', engine: 'InnoDB', comment: '用户表' },
        { name: 'Projects', rows: 840, size: '1.1 MB', engine: 'InnoDB', comment: '项目表' },
        { name: 'Contents', rows: 3200, size: '48 MB', engine: 'InnoDB', comment: '内容主表' },
        { name: 'Content_Versions', rows: 12400, size: '156 MB', engine: 'InnoDB', comment: '内容版本历史表' },
        { name: 'Reviews', rows: 560, size: '0.8 MB', engine: 'InnoDB', comment: '审核记录表' },
        { name: 'Logs', rows: 45000, size: '84 MB', engine: 'InnoDB', comment: '系统审计日志' },
        { name: 'Knowledge_Bases', rows: 12, size: '0.5 MB', engine: 'InnoDB', comment: 'RAG知识库配置' },
        { name: 'Ai_Agents', rows: 8, size: '0.2 MB', engine: 'InnoDB', comment: 'AI智能体配置' },
    ];

    const triggers = [
        { name: 'trg_content_version_control', event: 'BEFORE UPDATE', table: 'Contents' },
        { name: 'trg_review_status_sync', event: 'AFTER INSERT', table: 'Reviews' },
        { name: 'trg_content_audit_log', event: 'AFTER DELETE', table: 'Contents' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <Link href="/admin/database" style={{ color: '#888', textDecoration: 'none' }}>&larr; 返回</Link>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem', margin: 0 }}>Schema 结构浏览</h1>
                </div>

                <div className="card animate-fade-in delay-100" style={{ marginBottom: '2rem', padding: 0 }}>
                    <h3 style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', margin: 0 }}>数据表 (Tables)</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', background: 'rgba(255,255,255,0.02)' }}>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>表名</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>行数 (预估)</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>大小</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>引擎</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>备注</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tables.map(t => (
                                <tr key={t.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace', color: '#4facfe' }}>{t.name}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>{t.rows.toLocaleString()}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#888' }}>{t.size}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#888' }}>{t.engine}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: '#888' }}>{t.comment}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <button className="btn btn-glass" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>详情</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card animate-fade-in delay-200" style={{ padding: 0 }}>
                    <h3 style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', margin: 0 }}>活跃触发器 (Active Triggers)</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', background: 'rgba(255,255,255,0.02)' }}>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>触发器名称</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>事件</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>关联表</th>
                                <th style={{ padding: '1rem 1.5rem', color: '#888' }}>状态</th>
                            </tr>
                        </thead>
                        <tbody>
                            {triggers.map(t => (
                                <tr key={t.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace', color: '#ffbd2e' }}>{t.name}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>{t.event}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace' }}>{t.table}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{ color: '#27c93f', background: 'rgba(39, 201, 63, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                                            运行中
                                        </span>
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
