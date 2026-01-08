'use client';

import AdminSidebar from '../../components/AdminSidebar';
import TiltCard from '../../components/TiltCard';

export default function AdminPage() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#050505' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <h1 className="animate-fade-in" style={{ fontSize: '2rem', fontWeight: 800 }}>
                        社会治理驾驶舱
                        <span style={{ fontSize: '1.2rem', color: '#666', marginLeft: '1rem', fontWeight: 400 }}>Governance Cockpit</span>
                    </h1>
                    <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem' }}>
                        <span style={{ padding: '0.5rem 1rem', background: '#111', borderRadius: '8px', color: '#27c93f', border: '1px solid #333' }}>● 舆情监控中</span>
                        <span style={{ padding: '0.5rem 1rem', background: '#111', borderRadius: '8px', color: '#4facfe', border: '1px solid #333' }}>● 数据库健康</span>
                    </div>
                </div>

                {/* Big Data Screen Cards */}
                <div className="grid grid-cols-3 gap-6 animate-fade-in delay-100" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ background: 'linear-gradient(180deg, rgba(211, 47, 47, 0.1), transparent)', border: '1px solid rgba(211, 47, 47, 0.2)' }}>
                        <div style={{ fontSize: '0.9rem', color: '#ff8a80', marginBottom: '0.5rem' }}>待处置合规风险</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#ff5252' }}>12 <span style={{ fontSize: '1rem' }}>件</span></div>
                        <div style={{ height: '4px', background: '#333', marginTop: '1rem', borderRadius: '2px' }}>
                            <div style={{ width: '30%', height: '100%', background: '#ff5252' }}></div>
                        </div>
                    </div>
                    <div className="card" style={{ background: 'linear-gradient(180deg, rgba(33, 150, 243, 0.1), transparent)', border: '1px solid rgba(33, 150, 243, 0.2)' }}>
                        <div style={{ fontSize: '0.9rem', color: '#90caf9', marginBottom: '0.5rem' }}>今日活跃网格员</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#448aff' }}>485 <span style={{ fontSize: '1rem' }}>人</span></div>
                        <div style={{ height: '4px', background: '#333', marginTop: '1rem', borderRadius: '2px' }}>
                            <div style={{ width: '85%', height: '100%', background: '#448aff' }}></div>
                        </div>
                    </div>
                    <div className="card" style={{ background: 'linear-gradient(180deg, rgba(76, 175, 80, 0.1), transparent)', border: '1px solid rgba(76, 175, 80, 0.2)' }}>
                        <div style={{ fontSize: '0.9rem', color: '#a5d6a7', marginBottom: '0.5rem' }}>AI 辅助办案量</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#69f0ae' }}>2,109 <span style={{ fontSize: '1rem' }}>次</span></div>
                        <div style={{ height: '4px', background: '#333', marginTop: '1rem', borderRadius: '2px' }}>
                            <div style={{ width: '60%', height: '100%', background: '#69f0ae' }}></div>
                        </div>
                    </div>
                </div>

                {/* Digital Twin Map & Logs */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    <TiltCard className="animate-fade-in delay-200" style={{
                        minHeight: '400px',
                        display: 'flex',
                        position: 'relative',
                        overflow: 'hidden',
                        background: '#000',
                        border: '1px solid #333'
                    }}>
                        {/* Grid Background */}
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, right: 0, bottom: 0,
                            backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                            transform: 'perspective(500px) rotateX(60deg) scale(2)',
                            transformOrigin: '50% 100%',
                            opacity: 0.3
                        }}></div>

                        {/* Title Overlay */}
                        <div style={{ position: 'absolute', top: '20px', left: '25px', zIndex: 10 }}>
                            <div style={{ color: '#4facfe', fontWeight: 800, letterSpacing: '2px', fontSize: '1.2rem' }}>数字孪生底座</div>
                            <div style={{ color: '#666', fontSize: '0.8rem' }}>实时治理数据中心</div>
                        </div>

                        {/* Animated Data Points */}
                        <div style={{ position: 'absolute', top: '30%', left: '20%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="floating-orb" style={{ width: '20px', height: '20px', background: 'red', animation: 'pulse-glow 1s infinite' }}></div>
                            <div style={{ marginTop: '5px', background: 'rgba(255,0,0,0.8)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem' }}>突发纠纷</div>
                        </div>
                        <div style={{ position: 'absolute', top: '60%', left: '70%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="floating-orb" style={{ width: '15px', height: '15px', background: '#00ff88', animation: 'pulse-glow 2s infinite' }}></div>
                            <div style={{ marginTop: '5px', background: 'rgba(0,255,136,0.2)', color: '#00ff88', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem' }}>网格主要求</div>
                        </div>

                        {/* Database Connection Visualization */}
                        <div style={{
                            position: 'absolute', bottom: '20px', right: '20px',
                            background: 'rgba(0,0,0,0.8)', border: '1px solid #444',
                            padding: '1rem', borderRadius: '12px', width: '200px'
                        }}>
                            <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>数据源</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                                <div style={{ width: '8px', height: '8px', background: '#4facfe', borderRadius: '50%' }}></div>
                                <span style={{ fontSize: '0.8rem' }}>IoT 传感网络 (Redis)</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{ width: '8px', height: '8px', background: '#ff0080', borderRadius: '50%' }}></div>
                                <span style={{ fontSize: '0.8rem' }}>上报数据 (MySQL)</span>
                            </div>
                        </div>
                    </TiltCard>

                    <div className="animate-fade-in delay-300" style={{ display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '1rem', color: '#888', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span>🛡️</span> 安全审计实时流
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1, overflowY: 'auto', maxHeight: '400px' }}>
                            {[
                                { msg: '检测到敏感词 "非法集资"', level: 'HIGH', time: '10:42:01', source: 'Text-Filter' },
                                { msg: 'IP 192.168.1.5 尝试越权访问', level: 'WARN', time: '10:41:55', source: 'Firewall' },
                                { msg: '内容 ID#8902 已归档', level: 'INFO', time: '10:40:12', source: 'DB-Trigger' },
                                { msg: '用户 Admin 登录成功', level: 'INFO', time: '10:38:00', source: 'Auth' },
                                { msg: '知识库索引更新完成', level: 'INFO', time: '10:35:00', source: 'Milvus' },
                            ].map((log, i) => (
                                <div key={i} style={{
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '8px',
                                    borderLeft: log.level === 'HIGH' ? '3px solid #ff5252' : log.level === 'WARN' ? '3px solid #ffbd2e' : '3px solid #27c93f',
                                    fontSize: '0.85rem'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                                        <span style={{ fontWeight: 600, color: log.level === 'HIGH' ? '#ff5252' : '#fff' }}>[{log.level}]</span>
                                        <span style={{ color: '#666' }}>{log.time}</span>
                                    </div>
                                    <div style={{ color: '#ccc', marginBottom: '0.2rem' }}>{log.msg}</div>
                                    <div style={{ color: '#444', fontSize: '0.75rem' }}>来源: {log.source}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
