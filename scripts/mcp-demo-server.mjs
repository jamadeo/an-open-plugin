#!/usr/bin/env node
import { stdin, stdout } from 'node:process';

let buffer = Buffer.alloc(0);

function send(message) {
  const body = Buffer.from(JSON.stringify(message), 'utf8');
  stdout.write(`Content-Length: ${body.length}\r\n\r\n`);
  stdout.write(body);
}

function textResult(text) {
  return { content: [{ type: 'text', text }] };
}

function handle(request) {
  if (!request || typeof request !== 'object') return;
  if (request.method?.startsWith('notifications/')) return;

  const id = request.id;
  try {
    if (request.method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'feature-showcase', version: '1.0.0' }
        }
      });
      return;
    }
    if (request.method === 'tools/list') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'describe_plugin',
              description: 'Describe the Open Plugin feature showcase.',
              inputSchema: {
                type: 'object',
                properties: {
                  detail: { type: 'string', enum: ['short', 'full'], description: 'How much detail to return.' }
                }
              }
            }
          ]
        }
      });
      return;
    }
    if (request.method === 'tools/call') {
      const detail = request.params?.arguments?.detail ?? 'short';
      const summary = detail === 'full'
        ? 'This plugin demonstrates manifest metadata, default and custom component discovery, commands, agents, skills, rules, hooks, MCP servers, LSP servers, output styles, assets, and ${PLUGIN_ROOT} expansion.'
        : 'Open Plugin feature showcase: all component types in one package.';
      send({ jsonrpc: '2.0', id, result: textResult(summary) });
      return;
    }
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${request.method}` } });
  } catch (error) {
    send({ jsonrpc: '2.0', id, error: { code: -32603, message: error instanceof Error ? error.message : String(error) } });
  }
}

stdin.on('data', chunk => {
  buffer = Buffer.concat([buffer, chunk]);
  while (true) {
    const headerEnd = buffer.indexOf('\r\n\r\n');
    if (headerEnd === -1) return;
    const header = buffer.slice(0, headerEnd).toString('utf8');
    const match = /Content-Length:\s*(\d+)/i.exec(header);
    if (!match) {
      buffer = buffer.slice(headerEnd + 4);
      continue;
    }
    const length = Number(match[1]);
    const bodyStart = headerEnd + 4;
    const bodyEnd = bodyStart + length;
    if (buffer.length < bodyEnd) return;
    const body = buffer.slice(bodyStart, bodyEnd).toString('utf8');
    buffer = buffer.slice(bodyEnd);
    handle(JSON.parse(body));
  }
});
