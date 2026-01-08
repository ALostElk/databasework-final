'use client';

import { useState } from 'react';
import DashboardSidebar from '../../../components/DashboardSidebar';
import TiltCard from '../../../components/TiltCard';

export default function KnowledgeBasePage() {
    const [kbs, setKbs] = useState([
        { id: 1, name: 'Company Wiki', type: 'FAISS', docs: 156, status: 'Ready' },
        { id: 2, name: 'Product Manuals', type: 'MILVUS', docs: 42, status: 'Indexing' },
        { id: 3, name: 'Legal Documents', type: 'CHROMA', docs: 890, status: 'Ready' },
    ]);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#000' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h1 className="animate-fade-in" style={{ fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(90deg, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                            知识库 (RAG)
                        </h1>
                        <p className="animate-fade-in delay-100" style={{ color: '#666', marginTop: '0.5rem' }}>
                            管理您的私有向量数据库，增强 AI 的回答准确性。
                        </p>
                    </div>
                    <button className="btn btn-primary animate-fade-in delay-200">
                        + 新建知识库
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-6 animate-fade-in delay-300" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                    {kbs.map((kb) => (
                        <TiltCard key={kb.id} className="card-hover">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem', borderRadius: '8px', fontSize: '1.5rem' }}>
                                    📚
                                </div>
                                <span style={{
                                    padding: '0.2rem 0.6rem',
                                    borderRadius: '12px',
                                    fontSize: '0.7rem',
                                    background: kb.status === 'Ready' ? 'rgba(39, 201, 63, 0.1)' : 'rgba(255, 189, 46, 0.1)',
                                    color: kb.status === 'Ready' ? '#27c93f' : '#ffbd2e'
                                }}>
                                    {kb.status}
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>{kb.name}</h3>
                            <div style={{ display: 'flex', gap: '1rem', color: '#888', fontSize: '0.9rem' }}>
                                <span>Engine: {kb.type}</span>
                                <span>Docs: {kb.docs}</span>
                            </div>
                            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-glass" style={{ flex: 1, fontSize: '0.8rem' }}>上传文档</button>
                                <button className="btn btn-glass" style={{ flex: 1, fontSize: '0.8rem' }}>设置</button>
                            </div>
                        </TiltCard>
                    ))}

                    <div style={{ border: '2px dashed #333', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px', cursor: 'pointer', transition: '0.2s', color: '#666' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>+</div>
                        <div>创建新知识库</div>
                    </div>
                </div>
            </main>
        </div>
    );
}
