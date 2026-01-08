'use client';

import AdminSidebar from '../../../components/AdminSidebar';
import Link from 'next/link';
import TiltCard from '../../../components/TiltCard';

export default function DatabasePage() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem', fontWeight: 800 }}>
                        自主可控数据底座
                        <span style={{ fontSize: '1rem', color: '#666', marginLeft: '1rem', fontWeight: 400 }}>Trustworthy Data Infrastructure</span>
                    </h1>
                    <span style={{ padding: '0.5rem 1rem', background: 'rgba(39, 201, 63, 0.1)', color: '#27c93f', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid rgba(39, 201, 63, 0.2)' }}>
                        ● 运行状态: 优
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-6 animate-fade-in delay-100" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>

                    {/* MySQL Card */}
                    <TiltCard className="card" style={{ borderTop: '4px solid #0070f3', background: 'linear-gradient(180deg, rgba(0, 112, 243, 0.05), transparent)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h3 style={{ color: '#0070f3', fontSize: '1.4rem', margin: 0, fontWeight: 700 }}>MySQL 8.0</h3>
                            <span style={{ fontSize: '0.7rem', color: '#fff', background: '#0070f3', padding: '2px 8px', borderRadius: '4px', height: 'fit-content' }}>CORE</span>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem' }}>核心关系数据 / 事务处理</div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', color: '#ddd' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>存储总量</span>
                                <span style={{ fontFamily: 'monospace' }}>1.2 GB</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>查询吞吐 (QPS)</span>
                                <span style={{ fontFamily: 'monospace', color: '#27c93f' }}>845 /s</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>活跃触发器</span>
                                <span style={{ fontFamily: 'monospace' }}>3</span>
                            </div>
                        </div>
                        <Link href="/admin/database/tables" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', textAlign: 'center', display: 'block', fontSize: '0.9rem', background: 'rgba(0, 112, 243, 0.1)', color: '#0070f3', border: '1px solid rgba(0, 112, 243, 0.3)' }}>
                            管理 Schema &rarr;
                        </Link>
                    </TiltCard>

                    {/* Redis Card */}
                    <TiltCard className="card" style={{ borderTop: '4px solid #d32f2f', background: 'linear-gradient(180deg, rgba(211, 47, 47, 0.05), transparent)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h3 style={{ color: '#d32f2f', fontSize: '1.4rem', margin: 0, fontWeight: 700 }}>Redis 7.0</h3>
                            <span style={{ fontSize: '0.7rem', color: '#fff', background: '#d32f2f', padding: '2px 8px', borderRadius: '4px', height: 'fit-content' }}>CACHE</span>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem' }}>热点数据缓存 / 会话管理</div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', color: '#ddd' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>内存占用</span>
                                <span style={{ fontFamily: 'monospace' }}>48 MB</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>命中率</span>
                                <span style={{ fontFamily: 'monospace', color: '#ffbd2e' }}>96.5%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>活跃 Key</span>
                                <span style={{ fontFamily: 'monospace' }}>12,405</span>
                            </div>
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', fontSize: '0.9rem', background: 'rgba(211, 47, 47, 0.1)', color: '#d32f2f', border: '1px solid rgba(211, 47, 47, 0.3)' }}>
                            清除缓存
                        </button>
                    </TiltCard>

                    {/* Milvus Card */}
                    <TiltCard className="card" style={{ borderTop: '4px solid #ff0080', background: 'linear-gradient(180deg, rgba(255, 0, 128, 0.05), transparent)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h3 style={{ color: '#ff0080', fontSize: '1.4rem', margin: 0, fontWeight: 700 }}>Milvus 2.3</h3>
                            <span style={{ fontSize: '0.7rem', color: '#fff', background: '#ff0080', padding: '2px 8px', borderRadius: '4px', height: 'fit-content' }}>AI</span>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem' }}>RAG 知识库 / 向量检索</div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', color: '#ddd' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>向量总数</span>
                                <span style={{ fontFamily: 'monospace' }}>8.4 M</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '0.4rem' }}>
                                <span>索引类型</span>
                                <span style={{ fontFamily: 'monospace' }}>IVF_FLAT</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>集合数量</span>
                                <span style={{ fontFamily: 'monospace' }}>4</span>
                            </div>
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', fontSize: '0.9rem', background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', border: '1px solid rgba(255, 0, 128, 0.3)' }}>
                            查看向量
                        </button>
                    </TiltCard>

                </div>

                <div className="animate-fade-in delay-200" style={{ maxWidth: '600px' }}>
                    <Link href="/admin/database/query" className="card" style={{ textDecoration: 'none', transition: 'transform 0.2s', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #333' }}>
                        <div style={{ padding: '1.5rem', background: '#111', borderRadius: '12px', fontSize: '2rem' }}>💻</div>
                        <div>
                            <h3 style={{ marginBottom: '0.2rem', color: '#fff' }}>SQL 交互控制台</h3>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>SQL 语法检查、权限拦截、执行分析</p>
                        </div>
                    </Link>
                </div>
            </main>
        </div>
    );
}
