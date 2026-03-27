# Agent 开发学习进度

## 学习路径

### 阶段一：基础入门（当前）
- [x] 生成 Claude Agent SDK 交互式课程
- [ ] 学习模块 1：你的第一个 AI Agent
- [ ] 学习模块 2：认识演员们 - SDK 核心组件
- [ ] 学习模块 3：数据如何流动
- [ ] 学习模块 4：给 Agent 装备工具 - MCP 和自定义工具
- [ ] 学习模块 5：安全围栏 - Hook 和权限控制
- [ ] 学习模块 6：多 Agent 协作

### 阶段二：动手实践
- [ ] 用 Claude Agent SDK 写一个 Hello World Agent
- [ ] 写一个带自定义工具的 Agent
- [ ] 写一个 MCP Server 暴露自定义工具
- [ ] 实现 Hook 安全控制

### 阶段三：进阶项目
- [ ] 构建多 Agent 协作系统
- [ ] 集成 WebSocket 实现实时通信
- [ ] 构建完整的业务 Agent 应用

## 学习资源

| 资源 | 路径 | 说明 |
|------|------|------|
| 交互式课程 | `agent-sdk-course.html` | 浏览器打开即可学习 |
| SDK 演示代码 | `F:/github/claude-agent-sdk-demos` | 官方示例项目 |
| Hello World | `claude-agent-sdk-demos/hello-world/` | 最简单的入门示例 |
| Email Agent | `claude-agent-sdk-demos/email-agent/` | 高级 MCP 工具示例 |
| Research Agent | `claude-agent-sdk-demos/research-agent/` | 多 Agent 协作示例 |

## 核心概念速查

- **query()** - V1 API，单轮查询，返回 async generator
- **Session** - V2 API，多轮对话，自动保留上下文
- **Hook** - 拦截工具调用，实现安全控制（PreToolUse / PostToolUse）
- **MCP** - Model Context Protocol，为 Agent 添加自定义工具的标准协议
- **Tool** - Agent 可调用的能力（Bash, Read, Write, WebSearch 等）

## 学习笔记

> 在这里记录学习过程中的心得和问题
