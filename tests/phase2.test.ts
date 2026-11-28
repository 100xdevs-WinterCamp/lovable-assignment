import { describe, test, expect } from "bun:test";

describe("Phase 2: AI Setup", () => {
  describe("Environment", () => {
    test("API_KEY is set in environment", () => {
      expect(process.env.API_KEY).toBeDefined();
      expect(process.env.API_KEY).not.toBe("");
      expect(process.env.API_KEY).not.toBe("your-openrouter-api-key-here");
    });
  });

  describe("OpenRouter Client", () => {
    test("can create an OpenRouter client", async () => {
      const { OpenRouter } = await import("@openrouter/sdk");

      const client = new OpenRouter({
        apiKey: process.env.API_KEY,
      });

      expect(client).toBeDefined();
      expect(client.responses).toBeDefined();
    });

    test("can make a basic API call", async () => {
      const { OpenRouter } = await import("@openrouter/sdk");

      const client = new OpenRouter({
        apiKey: process.env.API_KEY,
      });

      const response = await client.responses.send({
        responsesRequest: {
          model: "google/gemini-2.5-flash",
          input: "Reply with exactly: HELLO",
        },
      });

      expect(response).toBeDefined();
      expect(response.output).toBeDefined();
      expect(response.output.length).toBeGreaterThan(0);
    }, 30_000);
  });

  describe("Agent Loop", () => {
    test("loop.ts exports runAgentLoop function", async () => {
      const mod = await import("../src/agent/loop");
      expect(typeof mod.runAgentLoop).toBe("function");
    });
  });

  describe("convertStoredMessagesToInputs", () => {
    test("is exported from convert.ts", async () => {
      const mod = await import("../src/agent/convert");
      expect(typeof mod.convertStoredMessagesToInputs).toBe("function");
    });

    test("converts a user message", async () => {
      const { convertStoredMessagesToInputs } = await import("../src/agent/convert");

      const result = convertStoredMessagesToInputs([
        { id: "1", role: "user", content: "hello", createdAt: new Date().toISOString() },
      ]);

      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty("role", "user");
      expect(result[0]).toHaveProperty("content", "hello");
    });

    test("converts a plain assistant message", async () => {
      const { convertStoredMessagesToInputs } = await import("../src/agent/convert");

      const result = convertStoredMessagesToInputs([
        { id: "1", role: "assistant", content: "Sure!", createdAt: new Date().toISOString() },
      ]);

      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty("role", "assistant");
      expect(result[0]).toHaveProperty("content", "Sure!");
    });

    test("converts an assistant message with tool calls into function_call + function_call_output pairs", async () => {
      const { convertStoredMessagesToInputs } = await import("../src/agent/convert");

      const result = convertStoredMessagesToInputs([
        {
          id: "msg1",
          role: "user",
          content: "create a file",
          createdAt: new Date().toISOString(),
        },
        {
          id: "msg2",
          role: "assistant",
          content: "Done!",
          toolCalls: [
            { name: "bash", arguments: '{"command":"echo hi"}', output: "hi" },
          ],
          createdAt: new Date().toISOString(),
        },
      ]);

      // user + function_call + function_call_output + assistant text = 4
      expect(result.length).toBeGreaterThanOrEqual(3);
      expect(result[0]).toHaveProperty("role", "user");

      const fnCall = result.find((r: any) => r.type === "function_call");
      expect(fnCall).toBeDefined();
      expect((fnCall as any).name).toBe("bash");

      const fnOutput = result.find((r: any) => r.type === "function_call_output");
      expect(fnOutput).toBeDefined();
      expect((fnOutput as any).output).toContain("hi");
    });

    test("function_call and function_call_output share the same callId", async () => {
      const { convertStoredMessagesToInputs } = await import("../src/agent/convert");

      const result = convertStoredMessagesToInputs([
        {
          id: "msg1",
          role: "assistant",
          content: "",
          toolCalls: [
            { name: "bash", arguments: '{"command":"ls"}', output: "file.txt" },
          ],
          createdAt: new Date().toISOString(),
        },
      ]);

      const fnCall = result.find((r: any) => r.type === "function_call") as any;
      const fnOutput = result.find((r: any) => r.type === "function_call_output") as any;

      expect(fnCall).toBeDefined();
      expect(fnOutput).toBeDefined();
      expect(fnCall.callId).toBe(fnOutput.callId);
    });
  });
});
