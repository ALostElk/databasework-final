'use client';

import { useState } from 'react';
import DashboardSidebar from '../../../components/DashboardSidebar';
import TiltCard from '../../../components/TiltCard';

export default function MarketPage() {
    const [deployStatus, setDeployStatus] = useState<{ [key: string]: string }>({});
    const [category, setCategory] = useState('全部');

    const handleDeploy = (modelName: string) => {
        setDeployStatus(prev => ({ ...prev, [modelName]: '部署中...' }));

        setTimeout(() => {
            setDeployStatus(prev => ({ ...prev, [modelName]: '运行中' }));
        }, 2000);
    };

    const models = [
        { name: 'Gov-Chat (政务问答)', type: '文本', color: '#de2910' },
        { name: 'Red-Art (红色绘图)', type: '图像', color: '#ffd700' },
        { name: 'Law-Assistant (法律顾问)', type: '文本', color: '#0056b3' },
        { name: 'Policy-RAG (政策智库)', type: '文本', color: '#27c93f' },
        { name: 'Grid-Master (网格助理)', type: '代码', color: '#ff0080' },
        { name: 'Public-Opinion (舆情分析)', type: '文本', color: '#7928ca' },
    ];

    const filteredModels = category === '全部' ? models : models.filter(m => m.type === category);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem' }}>模型市场</h1>
                    <div className="animate-fade-in" style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.25rem', borderRadius: '12px' }}>
                        {['全部', '文本', '图像', '代码'].map(c => (
                            <button
                                key={c}
                                onClick={() => setCategory(c)}
                                style={{
                                    padding: '0.4rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: category === c ? 'var(--surface)' : 'transparent',
                                    color: category === c ? 'white' : '#888',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem'
                                }}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="features" style={{ padding: 0, gap: '1.5rem' }}>
                    {filteredModels.map((model, i) => (
                        <TiltCard key={model.name} className="card animate-fade-in" style={{ cursor: 'default', animationDelay: `${i * 0.1}s` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: model.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    {model.name[0]}
                                </div>
                                <span style={{ padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', fontSize: '0.8rem', height: 'fit-content' }}>
                                    {model.type}
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{model.name}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#888' }}>
                                针对复杂场景优化的高性能智能大模型。
                            </p>

                            <button
                                onClick={() => handleDeploy(model.name)}
                                disabled={deployStatus[model.name] === '运行中'}
                                className="btn"
                                style={{
                                    width: '100%',
                                    marginTop: '1.5rem',
                                    padding: '0.6rem',
                                    background: deployStatus[model.name] === '运行中' ? 'rgba(39, 201, 63, 0.2)' :
                                        deployStatus[model.name] === '部署中...' ? 'rgba(255,255,255,0.1)' :
                                            'var(--primary)',
                                    color: deployStatus[model.name] === '运行中' ? '#27c93f' : 'white',
                                    border: deployStatus[model.name] === '运行中' ? '1px solid #27c93f' : 'none',
                                    cursor: deployStatus[model.name] === '运行中' ? 'default' : 'pointer'
                                }}
                            >
                                {deployStatus[model.name] || '立即部署'}
                            </button>
                        </TiltCard>
                    ))}
                </div>
            </main>
        </div>
    );
}
