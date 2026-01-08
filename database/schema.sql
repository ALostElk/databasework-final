-- AI 内容生成平台数据库设计脚本
-- 基于 MySQL 8.0
-- 包含核心表结构与业务触发器

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ==========================================
-- 1. 核心表结构设计
-- ==========================================

-- 用户表
DROP TABLE IF EXISTS `Users`;
CREATE TABLE `Users` (
  `user_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `email` varchar(100) NOT NULL COMMENT '邮箱',
  `password_hash` varchar(255) NOT NULL COMMENT '加密密码',
  `role` enum('CREATOR','ENTERPRISE','ADMIN') NOT NULL DEFAULT 'CREATOR' COMMENT '角色: 创作者, 企业, 管理员',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 项目表
DROP TABLE IF EXISTS `Projects`;
CREATE TABLE `Projects` (
  `project_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '项目ID',
  `user_id` bigint(20) NOT NULL COMMENT '创建者ID',
  `name` varchar(100) NOT NULL COMMENT '项目名称',
  `description` text COMMENT '项目描述',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`project_id`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_project_user` FOREIGN KEY (`user_id`) REFERENCES `Users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='项目表';

-- 内容表 (核心业务表)
DROP TABLE IF EXISTS `Contents`;
CREATE TABLE `Contents` (
  `content_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '内容ID',
  `project_id` bigint(20) NOT NULL COMMENT '所属项目ID',
  `title` varchar(200) DEFAULT NULL COMMENT '内容标题',
  `body_text` longtext COMMENT '生成的内容文本',
  `mongo_doc_id` varchar(100) DEFAULT NULL COMMENT '关联 MongoDB 文档 ID (存储非结构化大文本)',
  `vector_id` varchar(100) DEFAULT NULL COMMENT '关联向量库 ID (Milvus)',
  `current_version` int(11) DEFAULT '1' COMMENT '当前版本号',
  `status` enum('DRAFT','PENDING_REVIEW','PUBLISHED','REJECTED') NOT NULL DEFAULT 'DRAFT' COMMENT '状态',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`content_id`),
  KEY `idx_project_id` (`project_id`),
  CONSTRAINT `fk_content_project` FOREIGN KEY (`project_id`) REFERENCES `Projects` (`project_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='内容主表';

-- 内容版本历史表 (用于追溯)
DROP TABLE IF EXISTS `Content_Versions`;
CREATE TABLE `Content_Versions` (
  `version_id` bigint(20) NOT NULL AUTO_INCREMENT,
  `content_id` bigint(20) NOT NULL COMMENT '关联内容ID',
  `version_num` int(11) NOT NULL COMMENT '版本号',
  `body_text` longtext COMMENT '该版本的内容快照',
  `archived_at` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '归档时间',
  PRIMARY KEY (`version_id`),
  KEY `idx_content_version` (`content_id`, `version_num`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='内容版本历史表';

-- 审核记录表
DROP TABLE IF EXISTS `Reviews`;
CREATE TABLE `Reviews` (
  `review_id` bigint(20) NOT NULL AUTO_INCREMENT,
  `content_id` bigint(20) NOT NULL,
  `reviewer_id` bigint(20) NOT NULL COMMENT '审核员ID',
  `result` enum('PASS','REJECT') NOT NULL COMMENT '审核结果',
  `comment` varchar(500) DEFAULT NULL COMMENT '审核意见',
  `reviewed_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`review_id`),
  KEY `idx_content_id` (`content_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='审核记录表';

-- 系统审计日志表
DROP TABLE IF EXISTS `Logs`;
CREATE TABLE `Logs` (
  `log_id` bigint(20) NOT NULL AUTO_INCREMENT,
  `action` varchar(50) NOT NULL COMMENT '操作类型',
  `target_table` varchar(50) NOT NULL COMMENT '目标表',
  `target_id` bigint(20) NOT NULL COMMENT '目标记录ID',
  `details` json DEFAULT NULL COMMENT '详情快照',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统审计日志';

-- RAG 知识库表 (高级特性: 检索增强生成)
DROP TABLE IF EXISTS `Knowledge_Bases`;
CREATE TABLE `Knowledge_Bases` (
  `kb_id` bigint(20) NOT NULL AUTO_INCREMENT,
  `project_id` bigint(20) NOT NULL,
  `name` varchar(100) NOT NULL COMMENT '知识库名称',
  `vector_store_type` enum('FAISS','MILVUS','CHROMA') DEFAULT 'FAISS' COMMENT '向量数据库类型',
  `document_count` int DEFAULT 0 COMMENT '文档数量',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`kb_id`),
  CONSTRAINT `fk_kb_project` FOREIGN KEY (`project_id`) REFERENCES `Projects` (`project_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='RAG知识库配置';

-- AI 智能体表 (高级特性: Agentic Workflow)
DROP TABLE IF EXISTS `Ai_Agents`;
CREATE TABLE `Ai_Agents` (
  `agent_id` bigint(20) NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `name` varchar(100) NOT NULL COMMENT '智能体名称',
  `model_engine` varchar(50) NOT NULL COMMENT '底层模型引擎',
  `role_prompt` text COMMENT '角色设定提示词',
  `is_active` boolean DEFAULT true,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`agent_id`),
  CONSTRAINT `fk_agent_user` FOREIGN KEY (`user_id`) REFERENCES `Users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='AI智能体配置';

-- ==========================================
-- 2. 触发器设计 (核心逻辑)
-- ==========================================

DELIMITER $$

-- 触发器 1: 内容版本自动记录
-- 作用: 当 Contents 表更新时，自动将旧数据存入 Content_Versions，并递增版本号
DROP TRIGGER IF EXISTS `trg_content_version_control`$$
CREATE TRIGGER `trg_content_version_control`
BEFORE UPDATE ON `Contents`
FOR EACH ROW
BEGIN
    -- 仅当内容文本变化时才触发版本归档
    IF OLD.body_text != NEW.body_text THEN
        -- 1. 备份旧版本到历史表
        INSERT INTO Content_Versions (content_id, version_num, body_text, archived_at)
        VALUES (OLD.content_id, OLD.current_version, OLD.body_text, NOW());
        
        -- 2. 自动递增当前表的版本号
        SET NEW.current_version = OLD.current_version + 1;
    END IF;
END$$

-- 触发器 2: 审核状态自动同步
-- 作用: 当插入一条 Review 记录时，自动更新 Contents 表的状态
DROP TRIGGER IF EXISTS `trg_review_status_sync`$$
CREATE TRIGGER `trg_review_status_sync`
AFTER INSERT ON `Reviews`
FOR EACH ROW
BEGIN
    DECLARE new_status VARCHAR(20);
    
    -- 根据审核结果决定内容状态
    IF NEW.result = 'PASS' THEN
        SET new_status = 'PUBLISHED';
    ELSE
        SET new_status = 'REJECTED';
    END IF;
    
    -- 更新对应内容的状态
    UPDATE Contents 
    SET status = new_status 
    WHERE content_id = NEW.content_id;
END$$

-- 触发器 3: 删除日志审计
-- 作用: 任何内容被删除时，强制写入 Logs 表，防止恶意操作无痕迹
DROP TRIGGER IF EXISTS `trg_content_audit_log`$$
CREATE TRIGGER `trg_content_audit_log`
AFTER DELETE ON `Contents`
FOR EACH ROW
BEGIN
    INSERT INTO Logs (action, target_table, target_id, details, created_at)
    VALUES (
        'DELETE', 
        'Contents', 
        OLD.content_id, 
        JSON_OBJECT('title', OLD.title, 'final_version', OLD.current_version),
        NOW()
    );
END$$

DELIMITER ;

SET FOREIGN_KEY_CHECKS = 1;

-- 插入一些初始化数据用于测试
INSERT INTO Users (username, email, password_hash, role) VALUES 
('creator01', 'creator@ai.com', 'hashed_pw', 'CREATOR'),
('admin01', 'admin@ai.com', 'hashed_pw', 'ADMIN');

INSERT INTO Projects (user_id, name, description) VALUES 
(1, 'AI Novel Project', 'Generating a sci-fi novel');
