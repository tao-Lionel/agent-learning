import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { z } from "zod";
import { readFile } from "fs/promises";

const readFileTool = tool(
  async ({ filePath }) => {
    try {
      return await readFile(filePath, "utf-8");
    } catch (e) {
      return `读取文件失败: ${e.message}`;
    }
  },
  {
    name: "read_file",
    description:
      "读取指定路径的文件内容,当用户要求读取文件、查看代码、分析文件内容时，调用此工具，输入文件路径可以是相对路径或绝对路径",
    schema: z.object({
      filePath: z.string().describe("要读取的文件的路径"),
    }),
  },
);

const model = new ChatOpenAI({
  modelName: process.env.OPENAI_MODEL,
  apiKey: process.env.OPENAI_API_KEY,
  configuration: {
    baseURL: process.env.OPENAI_BASE_URL,
  },
  temperature: 0,
}).bindTools([readFileTool]);

const messages = [
  new SystemMessage(
    `你是一个代码助手，用户会让你读取文件并分析解释代码。请合理使用工具来完成任务。当用户要求你读取文件、查看代码、分析文件内容时，调用read_file工具，输入文件路径可以是相对路径或绝对路径。`,
  ),
  new HumanMessage(`请读取src/tool-file-read.mjs文件并解释代码`),
];

// tool-calling 循环：模型可能多次调用工具，直到生成最终回答
while (true) {
  const response = await model.invoke(messages);
  messages.push(response);

  // 没有 tool_calls 说明模型已经生成了最终回答
  if (!response.tool_calls?.length) {
    console.log(response.content);
    break;
  }

  // 执行工具调用，把结果返回给模型
  for (const call of response.tool_calls) {
    console.log(`[调用工具] ${call.name}(${JSON.stringify(call.args)})`);
    const result = await readFileTool.invoke(call.args);
    messages.push({
      role: "tool",
      content: result,
      tool_call_id: call.id,
    });
  }
}
