'use client';

import { useState } from 'react';
import AdminSidebar from '../../../components/AdminSidebar';

export default function ReviewsPage() {
    const [reviews, setReviews] = useState([
        { id: 1, type: 'Image', content: 'Prompt: "1921年红船会议历史场景复原"...', alert: false },
        { id: 2, type: 'Text', content: '...涉及XX敏感政治关键词，建议人工复核...', alert: true },
        { id: 3, type: 'Text', content: '社区春节联欢晚会主持词草稿...', alert: false },
    ]);

    const handleReview = (id: number, approved: boolean) => {
        // In a real app, this would call an API
        setReviews(prev => prev.filter(r => r.id !== id));
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <h1 className="animate-fade-in" style={{ fontSize: '2rem', marginBottom: '2rem' }}>内容审核队列</h1>

                {reviews.length === 0 ? (
                    <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '4rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                        <h3>太棒了！</h3>
                        <p style={{ color: '#888' }}>当前没有待审核的内容。</p>
                    </div>
                ) : (
                    <div className="features" style={{ padding: 0, gridTemplateColumns: 'repeat(1, 1fr)' }}>
                        {reviews.map((item, i) => (
                            <div key={item.id} className="card animate-fade-in" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                <div style={{
                                    width: '120px',
                                    height: '120px',
                                    background: item.type === 'Image' ? '#333' : '#222',
                                    borderRadius: '8px',
                                    flexShrink: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#666',
                                    fontSize: '0.8rem'
                                }}>
                                    {item.type === 'Image' ? '图片预览' : '文本预览'}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <h3 style={{ margin: 0 }}>内容生成 #{2040 + item.id}</h3>
                                            {item.alert && <span style={{ background: 'rgba(255,0,85,0.2)', color: '#ff0055', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>风险预警</span>}
                                        </div>
                                        <span style={{ color: '#ffbd2e' }}>待审核</span>
                                    </div>
                                    <p style={{ marginBottom: '1.5rem', color: '#ccc', fontFamily: item.type === 'Text' ? 'monospace' : 'inherit' }}>
                                        {item.content}
                                    </p>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <button
                                            onClick={() => handleReview(item.id, true)}
                                            className="btn btn-primary"
                                            style={{ background: '#27c93f', padding: '0.5rem 1.5rem', border: 'none' }}
                                        >
                                            通过
                                        </button>
                                        <button
                                            onClick={() => handleReview(item.id, false)}
                                            className="btn btn-primary"
                                            style={{ background: '#ff0055', padding: '0.5rem 1.5rem', border: 'none' }}
                                        >
                                            拒绝
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
