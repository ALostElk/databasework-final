'use client';

import { useState } from 'react';
import DashboardSidebar from '../../../components/DashboardSidebar';
import TiltCard from '../../../components/TiltCard';

export default function AgentsPage() {
    const [agents, setAgents] = useState([
        { id: 1, name: '社区法律顾问', model: 'Law-GPT', role: 'Legal Advisor', active: true, desc: '解答民法典相关邻里纠纷' },
        { id: 2, name: '党建文书助理', model: 'Red-Culture-v1', role: 'Secretary', active: true, desc: '生成支部会议纪要' },
        { id: 3, name: '网格化巡查员', model: 'Grid-Master', role: 'Inspector', active: false, desc: '分析社区安全隐患图像' },
    ]);

    const toggleAgent = (id) => {
        setAgents(agents.map(a => a.id === id ? { ...a, active: !a.active } : a));
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#000' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h1 className="animate-fade-in" style={{ fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(90deg, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                            智能体 (Agents)
                        </h1>
                        <p className="animate-fade-in delay-100" style={{ color: '#666', marginTop: '0.5rem' }}>
                            定义拥有特定角色和任务的 AI 智能体，赋予其自主工作能力。
                        </p>
                    </div>
                    <button className="btn btn-primary animate-fade-in delay-200">
                        + 创建智能体
                    </button>
                </div>

                <div className="flex flex-col gap-4 animate-fade-in delay-300" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {agents.map((agent) => (
                        <div key={agent.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', transition: '0.2s' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: agent.active ? 'linear-gradient(135deg, #0070f3, #00c6ff)' : '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                                    🤖
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.2rem', color: agent.active ? '#fff' : '#888' }}>
                                        {agent.name}
                                    </h3>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                                        模型: <span style={{ color: '#4facfe' }}>{agent.model}</span> • 角色: {agent.role}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', color: agent.active ? '#27c93f' : '#666' }}>
                                        {agent.active ? '运行中' : '已暂停'}
                                    </span>
                                    <div
                                        onClick={() => toggleAgent(agent.id)}
                                        style={{
                                            width: '40px',
                                            height: '20px',
                                            background: agent.active ? '#27c93f' : '#333',
                                            borderRadius: '10px',
                                            position: 'relative',
                                            cursor: 'pointer',
                                            transition: '0.3s'
                                        }}
                                    >
                                        <div style={{
                                            width: '16px',
                                            height: '16px',
                                            background: '#fff',
                                            borderRadius: '50%',
                                            position: 'absolute',
                                            top: '2px',
                                            left: agent.active ? '22px' : '2px',
                                            transition: '0.3s'
                                        }}></div>
                                    </div>
                                </div>
                                <button className="btn btn-glass" style={{ fontSize: '0.9rem' }}>配置</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
