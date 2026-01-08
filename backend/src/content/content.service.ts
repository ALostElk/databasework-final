import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content } from './content.entity'; // 假设实体已定义

@Injectable()
export class ContentService {
    constructor(
        @InjectRepository(Content)
        private contentRepository: Repository<Content>,
    ) { }

    async createContent(projectId: number, prompt: string): Promise<Content> {
        // 1. 调用 AI 服务生成内容 (Mock)
        const generatedText = await this.callAIModel(prompt);

        // 2. 保存新内容
        // 注意：无需手动处理版本号，数据库默认为 1
        const newContent = this.contentRepository.create({
            projectId,
            bodyText: generatedText,
            status: 'DRAFT',
        });
        return this.contentRepository.save(newContent);
    }

    async updateContent(contentId: number, newText: string): Promise<Content> {
        // 核心逻辑：直接更新当前内容
        // 数据库 Trigger 'trg_content_version_control' 会自动:
        // 1. 将旧内容移动到 content_versions 表
        // 2. 将当前版本号 +1
        // 应用层代码因此变得非常简洁，无需事务包裹复杂的备份逻辑
        await this.contentRepository.update(contentId, {
            bodyText: newText
        });

        return this.contentRepository.findOneBy({ contentId });
    }

    private async callAIModel(prompt: string): Promise<string> {
        return `[AI Generated] Simulation for: ${prompt}`;
    }
}
