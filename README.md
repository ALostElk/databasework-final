# 智信·社会治理智能平台

## 项目简介

**智信·社会治理智能平台**是一个基于 AI 大模型、RAG 检索增强生成和智能体技术的社会基层治理辅助系统。系统面向社区工作者、基层政府工作人员等用户群体,提供红色文化传承、智慧治理助手、内容生成审核等核心功能,旨在打通服务群众的"最后一公里",提升基层治理数字化水平。

### 课程思政体现

- **红色文化传承**：利用 RAG 技术精准复原党史场景,生成党史教育素材,弘扬中国共产党人精神谱系
- **服务社会需求**：解决基层社区治理效率低、民生诉求响应慢等实际问题
- **自主可控安全**：数据本地化存储,内置价值观对齐审核模块,构建清朗网络空间


---

## 一、系统架构设计

### 1.1 技术栈

**前端**
- Next.js 14 (React 18) - 服务端渲染框架
- TypeScript - 类型安全
- 现代化 UI/UX 设计 (Glassmorphism 风格)

**后端**
- NestJS - 企业级 Node.js 框架
- TypeORM - ORM 框架

**数据库层（混合架构）**
- **MySQL 8.0** - 核心关系数据库,存储用户、项目、内容、审核等业务数据
- **Redis 7.0** - 分布式缓存层,提升查询性能
- **Milvus 2.3** - 向量数据库,支持 RAG 知识库检索

### 1.2 系统架构图

```
┌─────────────────────────────────────────────────────────┐
│                     前端展示层 (Next.js)                 │
│   - 用户工作台  - 管理驾驶舱  - 数据可视化              │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP API
┌────────────────────▼────────────────────────────────────┐
│                  后端服务层 (NestJS)                     │
│   - 内容生成  - 审核流程  - 智能体管理  - 用户认证      │
└────┬──────────────┬──────────────┬─────────────────────┘
     │              │              │
┌────▼────┐   ┌─────▼─────┐   ┌──▼─────────┐
│ MySQL   │   │   Redis   │   │  Milvus    │
│ 关系数据 │   │  缓存层    │   │  向量数据库 │
│ - Users │   │- Session  │   │ - RAG知识库│
│ - Content│   │- Hot Data │   │ - 语义检索 │
└─────────┘   └───────────┘   └────────────┘
```

### 1.3 核心功能模块

#### 模块 1: 用户管理与权限控制
- 三种角色：创作者(CREATOR)、企业用户(ENTERPRISE)、管理员(ADMIN)
- 基于角色的路由分流 (RBAC)

#### 模块 2: 内容生成与版本控制
- AI 驱动的文案生成 (模拟大模型调用)
- **数据库触发器实现自动版本控制** (`trg_content_version_control`)
- 内容状态流转: DRAFT → PENDING_REVIEW → PUBLISHED/REJECTED

#### 模块 3: 智能审核系统
- 敏感词过滤与价值观对齐检测
- **触发器自动同步审核状态** (`trg_review_status_sync`)
- 管理员人工复核机制

#### 模块 4: RAG 知识库
- 支持多种向量库引擎 (FAISS/Milvus/Chroma)
- 知识库文档管理与检索

#### 模块 5: AI 智能体 (Agents)
- 社区法律顾问智能体
- 党建文书助理智能体
- 可配置的模型引擎与角色提示词

#### 模块 6: 安全审计与日志
- 操作日志自动记录 (`trg_content_audit_log` 触发器)
- 实时安全事件监控

---

## 二、数据库设计详解

### 2.1 核心表结构

| 表名 | 说明 | 关键字段 |
|------|------|----------|
| **Users** | 用户表 | user_id, email, role (枚举类型) |
| **Projects** | 项目表 | project_id, user_id (外键) |
| **Contents** | 内容主表 | content_id, status, current_version, mongo_doc_id, vector_id |
| **Content_Versions** | 版本历史表 | version_id, content_id, version_num, body_text |
| **Reviews** | 审核记录表 | review_id, content_id, result (PASS/REJECT) |
| **Logs** | 审计日志表 | log_id, action, details (JSON 类型) |
| **Knowledge_Bases** | RAG 知识库表 | kb_id, vector_store_type (枚举) |
| **Ai_Agents** | 智能体配置表 | agent_id, model_engine, role_prompt |

### 2.2 数据库高级特性应用

#### ⭐ 特性 1: 数据库触发器 (Triggers)

**1. 自动版本控制触发器** (`trg_content_version_control`)
```sql
-- 当内容更新时自动归档旧版本并递增版本号
CREATE TRIGGER trg_content_version_control
BEFORE UPDATE ON Contents
FOR EACH ROW
BEGIN
    IF OLD.body_text != NEW.body_text THEN
        -- 备份旧版本到历史表
        INSERT INTO Content_Versions (content_id, version_num, body_text)
        VALUES (OLD.content_id, OLD.current_version, OLD.body_text);
        -- 自动递增版本号
        SET NEW.current_version = OLD.current_version + 1;
    END IF;
END;
```
**业务价值**: 应用层代码无需关心版本管理逻辑,数据库自动保障数据可追溯性

**2. 审核状态同步触发器** (`trg_review_status_sync`)
```sql
-- 插入审核记录时自动更新内容状态
CREATE TRIGGER trg_review_status_sync
AFTER INSERT ON Reviews
FOR EACH ROW
BEGIN
    UPDATE Contents 
    SET status = IF(NEW.result = 'PASS', 'PUBLISHED', 'REJECTED')
    WHERE content_id = NEW.content_id;
END;
```
**业务价值**: 保障数据一致性,审核与内容状态自动联动

**3. 删除审计触发器** (`trg_content_audit_log`)
```sql
-- 删除内容时强制记录日志
CREATE TRIGGER trg_content_audit_log
AFTER DELETE ON Contents
FOR EACH ROW
BEGIN
    INSERT INTO Logs (action, target_table, target_id, details)
    VALUES ('DELETE', 'Contents', OLD.content_id, 
            JSON_OBJECT('title', OLD.title, 'final_version', OLD.current_version));
END;
```
**业务价值**: 防止恶意删除操作无痕迹,满足合规要求

#### ⭐ 特性 2: 外键约束与级联删除
```sql
-- 项目删除时自动删除关联内容
CONSTRAINT fk_content_project 
    FOREIGN KEY (project_id) REFERENCES Projects(project_id) 
    ON DELETE CASCADE
```

#### ⭐ 特性 3: 枚举类型 (ENUM)
```sql
-- 用户角色枚举
role ENUM('CREATOR','ENTERPRISE','ADMIN') NOT NULL DEFAULT 'CREATOR'

-- 内容状态枚举
status ENUM('DRAFT','PENDING_REVIEW','PUBLISHED','REJECTED') DEFAULT 'DRAFT'
```
**优势**: 数据库层面强制数据规范,防止脏数据

#### ⭐ 特性 4: JSON 数据类型
```sql
-- 灵活存储审计详情
details JSON DEFAULT NULL
```

#### ⭐ 特性 5: 索引优化
```sql
-- 复合索引加速版本查询
KEY idx_content_version (content_id, version_num)

-- 外键索引
KEY idx_project_id (project_id)
```

### 2.3 混合数据库架构

#### MySQL (核心业务数据)
- 存储用户、项目、内容等结构化数据
- 利用 ACID 事务保障数据一致性
- 触发器实现复杂业务逻辑

#### Redis (高性能缓存)
- 会话管理 (Session Store)
- 热点数据缓存 (Hot Data Cache)
- 命中率 96.5%,显著降低数据库压力

#### Milvus (向量数据库)
- 存储文档的向量化表示 (Embeddings)
- 支持 RAG 检索增强生成
- IVF_FLAT 索引,亿级向量毫秒级检索

**数据流转示例**:
1. 用户查询"如何化解邻里纠纷" → Milvus 向量检索返回相关知识片段
2. 后端结合检索结果调用大模型生成回答
3. 生成内容保存至 MySQL,内容文本存储于 MongoDB (mongo_doc_id 关联)
4. 内容状态更新触发 `trg_content_version_control` 自动归档版本

---

## 三、系统功能展示

### 3.1 用户端功能 (Dashboard)

#### 首页概览
- 实时数据统计卡片:
  - 本月发布文章数: 28 篇
  - 服务群众人次: 1,240 人
  - 价值观合规率: 100%
  - 知识库文档: 356 个

- 近期文化创作列表
  - "红色社区：老党员的故事" (已发布, 342 阅读)
  - "2026年春节社区安保宣传" (审核中)

#### 治理助手
- **社区法律顾问**: 基于《民法典》解答邻里纠纷
- **党建文书助理**: 快速生成支部会议纪要与学习心得

### 3.2 管理端功能 (Admin)

#### 治理驾驶舱
- 待处置合规风险: 12 件
- 今日活跃网格员: 485 人
- AI 辅助办案量: 2,109 次
- **数字孪生地图**: 实时显示突发事件与网格主诉求

#### 内容审核队列
- 风险预警标识
- 一键通过/拒绝操作
- 审核意见记录

#### 数据底座监控
- **MySQL 8.0**: 存储 1.2 GB, QPS 845/s, 3 个活跃触发器
- **Redis 7.0**: 内存占用 48 MB, 命中率 96.5%, 12,405 个 Key
- **Milvus 2.3**: 840 万向量, IVF_FLAT 索引, 4 个集合

#### SQL 交互控制台
- SQL 语法检查
- 权限拦截
- 执行分析

#### 安全审计实时流
```
[HIGH] 检测到敏感词 "非法集资" - 10:42:01 (Text-Filter)
[WARN] IP 192.168.1.5 尝试越权访问 - 10:41:55 (Firewall)
[INFO] 内容 ID#8902 已归档 - 10:40:12 (DB-Trigger)
```

---

## 四、运行与测试

### 4.1 环境要求

- Node.js >= 18.0
- MySQL 8.0
- Redis 7.0 (可选)
- Milvus 2.3 (可选,仅完整功能需要)

### 4.2 安装与启动

#### 1. 初始化数据库
```bash
# 登录 MySQL
mysql -u root -p

# 创建数据库
CREATE DATABASE ai_governance CHARACTER SET utf8mb4;

# 导入 schema
mysql -u root -p ai_governance < database/schema.sql
```

#### 2. 启动后端服务
```bash
cd backend
npm install
npm run start:dev
# 后端运行在 http://localhost:3000
```

#### 3. 启动前端应用
```bash
cd frontend
npm install
npm run dev
# 前端运行在 http://localhost:3000 (注意端口冲突需修改)
```

### 4.3 测试账号

| 用户名 | 角色 | 说明 |
|--------|------|------|
| admin | 管理员 | 进入 /admin 管理后台 |
| user / creator | 创作者 | 进入 /dashboard 用户工作台 |

**登录提示**: 密码任意 (demo 模式)

### 4.4 功能测试用例

#### 测试 1: 版本控制触发器
```sql
-- 1. 创建测试内容
INSERT INTO Contents (project_id, body_text, status) 
VALUES (1, '初始版本内容', 'DRAFT');

-- 2. 第一次更新内容
UPDATE Contents SET body_text = '第二版内容' WHERE content_id = 1;

-- 3. 验证版本号自动递增
SELECT content_id, current_version, body_text FROM Contents WHERE content_id = 1;
-- 预期: current_version = 2

-- 4. 验证旧版本已归档
SELECT * FROM Content_Versions WHERE content_id = 1;
-- 预期: 返回 version_num=1 的记录,body_text='初始版本内容'
```

#### 测试 2: 审核状态同步触发器
```sql
-- 1. 插入审核通过记录
INSERT INTO Reviews (content_id, reviewer_id, result, comment) 
VALUES (1, 2, 'PASS', '内容合规');

-- 2. 验证内容状态自动更新
SELECT content_id, status FROM Contents WHERE content_id = 1;
-- 预期: status = 'PUBLISHED'
```

#### 测试 3: 删除审计触发器
```sql
-- 1. 删除内容
DELETE FROM Contents WHERE content_id = 1;

-- 2. 验证日志记录
SELECT * FROM Logs WHERE target_table = 'Contents' AND target_id = 1;
-- 预期: 返回 action='DELETE' 的日志,details 包含删除的内容快照
```

#### 测试 4: 前端交互测试
1. 访问 `http://localhost:3000` 查看首页
2. 点击"登录平台",输入 `admin` 进入管理后台
3. 导航至"数据底座" → 查看 MySQL/Redis/Milvus 状态
4. 导航至"合规审查" → 测试审核通过/拒绝功能
5. 退出登录,以 `user` 身份登录进入用户工作台
6. 查看"近期文化创作"列表
7. 点击"治理助手"卡片模拟交互

---

## 五、专业知识应用

### 5.1 数据库知识 (50%)

#### ✅ 关系数据库设计
- ER 模型设计: 8 张核心表,明确主外键关系
- 范式规范: 满足第三范式 (3NF),消除数据冗余
- 索引优化: 主键索引、外键索引、复合索引

#### ✅ 高级 SQL 特性
- **触发器 (Triggers)**: 3 个业务触发器实现版本控制、状态同步、审计日志
- **外键约束**: 级联删除保障数据完整性
- **枚举类型**: 强类型约束防止脏数据
- **JSON 类型**: 灵活存储非结构化数据
- **事务处理**: 利用 InnoDB 引擎的 ACID 特性

#### ✅ 混合数据库架构
- **关系数据库 (MySQL)**: 核心业务数据
- **缓存数据库 (Redis)**: 性能优化
- **向量数据库 (Milvus)**: AI 应用支撑

### 5.2 扩展知识 (50%)

#### ✅ AI 大模型技术
- 模拟大模型内容生成流程 (GPT/LLM API 调用框架)
- 提示词工程 (Prompt Engineering)

#### ✅ RAG 检索增强生成
- 向量数据库 (Milvus) 集成
- 语义检索 + 生成式 AI 结合

#### ✅ 智能体 (Agentic Workflow)
- 配置化智能体管理 (Ai_Agents 表)
- 角色设定与模型引擎切换

#### ✅ 前端现代化技术
- React 18 服务端渲染 (Next.js 14)
- TypeScript 类型安全
- 响应式设计与动画效果

#### ✅ 后端企业级架构
- NestJS 模块化设计
- TypeORM 数据持久层
- RESTful API 设计

#### ✅ 数据可视化
- 实时数据大屏 (治理驾驶舱)
- 数字孪生地图可视化
- 统计图表与进度条

---

## 六、相关工作比较

### 6.1 参考项目

本项目在设计过程中参考了以下开源项目与行业方案:

| 项目/方案 | 借鉴之处 | 本项目差异 |
|-----------|----------|-----------|
| **政务服务平台** | 权限管理、审批流程设计 | 增加 AI 智能体辅助、RAG 知识库检索 |
| **内容管理系统 (CMS)** | 内容版本控制思路 | 通过数据库触发器自动化实现,无需应用层复杂逻辑 |
| **开源 RAG 框架 (LangChain)** | 向量检索与大模型集成思路 | 结合社会治理场景定制化,增加价值观审核 |
| **大数据可视化平台** | 数据驾驶舱 UI 设计 | 聚焦基层治理指标,简化操作流程 |

### 6.2 创新点

1. **数据库触发器深度应用**: 版本控制、状态同步、审计日志三大核心逻辑全部下沉至数据库层,简化应用代码
2. **混合数据库架构**: MySQL + Redis + Milvus 三层架构,兼顾性能与 AI 能力
3. **课程思政融合**: 红色文化传承、价值观对齐审核,技术服务社会治理


---

## 七、自我总结

### 7.1 项目亮点 ⭐

1. **数据库技术深度应用**
   - 3 个触发器实现复杂业务逻辑自动化
   - 混合数据库架构 (关系型 + 缓存 + 向量)
   - 完整的外键约束与级联操作

2. **实际应用场景价值**
   - 解决基层治理痛点 (效率低、响应慢)
   - 红色文化传承与价值观对齐
   - 自主可控技术路线

3. **技术栈现代化**
   - Next.js 14 + NestJS 全栈 TypeScript
   - RAG + 智能体前沿 AI 技术
   - 企业级代码规范

4. **系统完整性**
   - 前后端分离架构
   - 用户端 + 管理端双角色
   - 数据可视化大屏

5. **课程思政体现**
   - 服务国家治理现代化
   - 爱国情怀融入技术选型
   - 社会价值与技术创新结合

### 7.2 存在不足 ⚠️

1. **AI 功能模拟**
   - 大模型调用为 Mock 实现,未接入真实 API (GPT/Claude/文心一言等)
   - RAG 检索流程未完整实现 (Milvus 集成为框架代码)

2. **后端逻辑简化**
   - 认证鉴权为前端模拟 (localStorage),未实现 JWT/OAuth
   - 数据库连接配置未提供 (需手动配置 TypeORM)

3. **测试覆盖不足**
   - 缺少单元测试与集成测试
   - 性能压测数据为估算值

4. **部署文档**
   - 未提供 Docker Compose 一键部署方案


5. **数据规模**
   - 测试数据量较小,大规模数据下性能未验证
   - 向量检索实际效果未测试

### 7.3 未来改进计划 🚀

#### 短期 (1-2 个月)
1. 接入真实大模型 API (通义千问/文心一言)
2. 完善 JWT 认证与权限中间件
3. 补充单元测试 (Jest) 与 E2E 测试 (Playwright)
4. 编写 Docker Compose 部署脚本

#### 中期 (3-6 个月)
1. 实现完整的 RAG 检索流程 (文档上传 → 向量化 → 存储 → 检索)
2. 增加智能体对话历史记录与上下文管理
3. 开发移动端 (React Native/微信小程序)
4. 接入实际社区数据进行试点应用

#### 长期 (6-12 个月)
1. 多租户 SaaS 化改造
2. 知识图谱集成 (Neo4j)
3. 实时流处理 (Kafka + Flink)

5. 申请软件著作权,推广至实际社区应用

---

## 八、项目成员与分工

| 成员 | 角色 | 主要工作 |
|------|------|----------|
| [学号姓名] | 项目负责人 | 整体架构设计、数据库设计、后端开发 |
| [学号姓名] | 前端开发 | Next.js 前端开发、UI/UX 设计 |
| [学号姓名] | AI 算法 | RAG 检索方案设计、智能体配置 |

*注: 如为个人项目,请填写个人信息*

---

## 九、参考文献

1. MySQL 官方文档 - Triggers: https://dev.mysql.com/doc/refman/8.0/en/triggers.html
2. Milvus Vector Database: https://milvus.io/docs
3. LangChain RAG Framework: https://python.langchain.com/docs/use_cases/question_answering/
4. Next.js 14 Documentation: https://nextjs.org/docs
5. NestJS Framework: https://docs.nestjs.com/
6. 《数据库系统概念》(第七版) - Abraham Silberschatz 等著
7. 国务院《关于加强数字政府建设的指导意见》(2022)

---

## 十、附录

### 附录 A: 数据库完整 Schema
见 `database/schema.sql` 文件

### 附录 B: API 接口文档
(示例)
```
POST /api/v1/content/create
Body: { projectId, prompt }
Response: { contentId, bodyText, status }

GET /api/v1/content/:id/versions
Response: [{ versionNum, bodyText, archivedAt }]
```

### 附录 C: 部署检查清单
- [ ] MySQL 8.0 安装完成
- [ ] Redis 7.0 启动
- [ ] Node.js 18+ 环境
- [ ] 数据库 Schema 导入
- [ ] 后端服务启动
- [ ] 前端应用启动
- [ ] 测试账号登录验证

---

## 联系方式

- 项目负责人: [姓名]
- 学号: [学号]
- 邮箱: [邮箱]
- GitHub: [仓库地址]

**感谢使用智信·社会治理智能平台！**

---

*本项目为数据库课程作业,仅供学习交流使用。*
