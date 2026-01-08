import Link from 'next/link';
import TiltCard from '../components/TiltCard';
import TypingEffect from '../components/TypingEffect';

export default function Home() {
    return (
        <main>
            <nav className="navbar" style={{ padding: '1rem 0', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <div className="animate-fade-in" style={{ fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        智信·社会治理
                    </div>
                    <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem' }}>
                        <Link href="/login" className="btn btn-glass">登录平台</Link>
                        <Link href="/login" className="btn btn-primary" style={{ background: 'linear-gradient(90deg, #d32f2f, #b71c1c)' }}>立即试用</Link>
                    </div>
                </div>
            </nav>

            <section className="hero" style={{ paddingTop: '8rem', paddingBottom: '6rem', position: 'relative', overflow: 'hidden' }}>
                <div className="floating-orb" style={{ top: '10%', left: '10%', width: '300px', height: '300px', background: '#d32f2f', opacity: 0.2, animationDelay: '0s' }}></div>
                <div className="floating-orb" style={{ bottom: '10%', right: '10%', width: '400px', height: '400px', background: '#b71c1c', opacity: 0.15, animationDelay: '-2s' }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div className="animate-fade-in" style={{ marginBottom: '1.5rem', color: '#ff4d4d', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.9rem', fontWeight: 600, border: '1px solid rgba(255, 77, 77, 0.3)', padding: '0.5rem 1rem', borderRadius: '30px' }}>
                        数据库课程探索项目
                    </div>

                    <h1 className="animate-fade-in delay-100" style={{
                        fontSize: '4.5rem',
                        fontWeight: 900,
                        lineHeight: 1.2,
                        marginBottom: '2rem',
                        textAlign: 'center',
                        letterSpacing: '-0.02em'
                    }}>
                        文化传承与社会治理的<br />
                        <span style={{
                            background: 'linear-gradient(135deg, #ff4d4d 0%, #ff0000 50%, #b71c1c 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            textShadow: '0 10px 30px rgba(255,0,0,0.2)'
                        }}>
                            <TypingEffect texts={['新一代智能引擎', '数字化解决方案', '智慧大脑', '安全底座']} />
                        </span>
                    </h1>

                    <p className="animate-fade-in delay-200" style={{ fontSize: '1.3rem', color: '#aaa', maxWidth: '800px', textAlign: 'center', lineHeight: 1.8, marginBottom: '4rem' }}>
                        构建“大模型+知识库+智能体”三位一体的自主可控平台。
                        <br />
                        讲好中国故事，服务基层治理，让 AI 技术更有温度、更懂国情。
                    </p>

                    <div className="animate-fade-in delay-300" style={{ display: 'flex', gap: '2rem' }}>
                        <Link href="/login" className="btn btn-primary" style={{ padding: '1.2rem 3.5rem', fontSize: '1.2rem', background: 'linear-gradient(90deg, #d32f2f, #b71c1c)', boxShadow: '0 10px 30px rgba(211, 47, 47, 0.3)' }}>
                            进入系统
                        </Link>
                        <Link href="#features" className="btn btn-glass" style={{ padding: '1.2rem 3.5rem', fontSize: '1.2rem' }}>
                            核心架构
                        </Link>
                    </div>
                </div>
            </section>

            {/* Feature Cards */}
            <section id="features" style={{ padding: '6rem 0', background: 'linear-gradient(180deg, transparent, rgba(200, 0, 0, 0.02))' }}>
                <div className="container">
                    <div className="grid grid-cols-3 gap-8 animate-fade-in delay-300" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                        <TiltCard className="p-8" style={{ background: 'linear-gradient(145deg, rgba(255,0,0,0.05) 0%, rgba(0,0,0,0.4) 100%)', border: '1px solid rgba(255, 77, 77, 0.1)' }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>�️</div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem', color: '#ff4d4d' }}>红色文化传承</h3>
                            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '1.05rem' }}>
                                依托 RAG 检索增强技术，精准复原历史场景、生成党史教育素材，弘扬以伟大建党精神为源头的中国共产党人精神谱系。
                            </p>
                        </TiltCard>

                        <TiltCard className="p-8" style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.4) 100%)' }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>⚖️</div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>基层智慧治理</h3>
                            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '1.05rem' }}>
                                部署 24 小时在线的“社区助理智能体”，自动分类处理民生诉求，化解邻里纠纷，打通服务群众的“最后一公里”。
                            </p>
                        </TiltCard>

                        <TiltCard className="p-8" style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.4) 100%)' }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>🔒</div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>自主可控安全</h3>
                            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '1.05rem' }}>
                                数据本地化存储，内置价值观对齐审核模块，确保生成内容的政治导向正确与信息安全，构建清朗网络空间。
                            </p>
                        </TiltCard>
                    </div>
                </div>
            </section>

            {/* Hybrid Tech Demo */}
            <section style={{ padding: '6rem 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>高性能混合架构</h2>
                        <p style={{ color: '#666', fontSize: '1.1rem' }}>关系型数据库核心 + 向量知识库扩展 + 分布式缓存加速</p>
                    </div>

                    <div className="animate-fade-in" style={{
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '24px',
                        padding: '3rem',
                        border: '1px solid var(--glass-border)',
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        position: 'relative',
                        maxWidth: '1000px',
                        margin: '0 auto'
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', color: '#4facfe', marginBottom: '0.5rem', fontWeight: 'bold' }}>MySQL 8.0</div>
                            <div style={{ color: '#888' }}>核心业务数据</div>
                        </div>
                        <div style={{ fontSize: '2.5rem', color: '#666' }}>+</div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', color: '#ff0080', marginBottom: '0.5rem', fontWeight: 'bold' }}>Milvus</div>
                            <div style={{ color: '#888' }}>向量知识库</div>
                        </div>
                        <div style={{ fontSize: '2.5rem', color: '#666' }}>+</div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', color: '#27c93f', marginBottom: '0.5rem', fontWeight: 'bold' }}>Redis</div>
                            <div style={{ color: '#888' }}>极速缓存层</div>
                        </div>
                    </div>
                </div>
            </section>

            <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '4rem 0', background: '#000' }}>
                <div className="container" style={{ textAlign: 'center', color: '#666' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                        智信·社会治理
                    </div>
                    <p>基于数据库驱动架构与原生 AI 技术驱动。</p>
                    <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#444' }}>
                        © 2026 智信平台
                    </p>
                </div>
            </footer>
        </main>
    );
}
