'use client';

import DashboardSidebar from '../../components/DashboardSidebar';
import TiltCard from '../../components/TiltCard';

export default function Dashboard() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#000' }}>
            <DashboardSidebar />
            <main style={{ marginLeft: '240px', flex: 1, padding: '2rem 4rem' }}>
                <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                    <div>
                        <h1 className="animate-fade-in" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                            早安，<span style={{ color: '#d32f2f' }}>宣传专员</span>
                        </h1>
                        <p className="animate-fade-in delay-100" style={{ color: '#888' }}>
                            今天是 2026年1月7日，系统运行平稳。您有 3 项待处理的社区服务任务。
                        </p>
                    </div>
                    <div className="animate-fade-in delay-200" style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ background: 'linear-gradient(90deg, #d32f2f, #b71c1c)' }}>+ 新建宣传任务</button>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-4 gap-6 animate-fade-in delay-200" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div className="card" style={{ borderLeft: '4px solid #d32f2f' }}>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '0.5rem' }}>本月发布文章</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>28 <span style={{ fontSize: '1rem', color: '#d32f2f' }}>篇</span></div>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid #ffbd2e' }}>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '0.5rem' }}>服务群众人次</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>1,240 <span style={{ fontSize: '1rem', color: '#ffbd2e' }}>人</span></div>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid #27c93f' }}>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '0.5rem' }}>价值观合规率</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>100%</div>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid #0070f3' }}>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '0.5rem' }}>知识库文档</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>356 <span style={{ fontSize: '1rem', color: '#0070f3' }}>个</span></div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    <div>
                        <h2 className="animate-fade-in delay-300" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>近期文化创作</h2>
                        <div className="flex flex-col gap-4 animate-fade-in delay-400" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { title: '红色社区：老党员的故事', status: '已发布', date: '2小时前', views: 342, type: '文章' },
                                { title: '2026年春节社区安保宣传', status: '审核中', date: '5小时前', views: 0, type: '海报' },
                                { title: '街道办事处数字化转型方案', status: '草稿', date: '1天前', views: 0, type: '文档' },
                            ].map((item, i) => (
                                <TiltCard key={i} className="card-hover">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {item.type === '文章' ? '📝' : item.type === '海报' ? '🎨' : '📄'}
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.title}</h3>
                                                <p style={{ color: '#666', fontSize: '0.8rem' }}>{item.date} • {item.views} 阅读</p>
                                            </div>
                                        </div>
                                        <span style={{
                                            padding: '0.3rem 0.8rem',
                                            borderRadius: '12px',
                                            fontSize: '0.8rem',
                                            background: item.status === '已发布' ? 'rgba(39, 201, 63, 0.1)' : item.status === '审核中' ? 'rgba(255, 189, 46, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                            color: item.status === '已发布' ? '#27c93f' : item.status === '审核中' ? '#ffbd2e' : '#fff'
                                        }}>
                                            {item.status}
                                        </span>
                                    </div>
                                </TiltCard>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="animate-fade-in delay-300" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>常用治理助手</h2>
                        <div className="flex flex-col gap-4 animate-fade-in delay-400" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <TiltCard>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <div style={{ fontSize: '1.5rem' }}>⚖️</div>
                                    <div style={{ fontWeight: 600 }}>社区法律顾问</div>
                                </div>
                                <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '1rem' }}>基于《民法典》解答邻里纠纷。</p>
                                <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8rem', padding: '0.5rem' }}>咨询</button>
                            </TiltCard>
                            <TiltCard>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <div style={{ fontSize: '1.5rem' }}>🚩</div>
                                    <div style={{ fontWeight: 600 }}>党建文书助理</div>
                                </div>
                                <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '1rem' }}>快速生成支部会议纪要与学习心得。</p>
                                <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8rem', padding: '0.5rem' }}>生成</button>
                            </TiltCard>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
