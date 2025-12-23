import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { GraphQLClient } from "graphql-request";
import {
  buildClientSchema,
  printSchema,
  GraphQLSchema,
  getIntrospectionQuery,
  IntrospectionQuery
} from "graphql";
import config from "./config.js";

// Create an MCP server
const server = new McpServer({
  name: "GraphQL MCP Server",
  version: "1.0.0"
});

// Cache for storing GraphQL schemas
const schemaCache = new Map<string, GraphQLSchema>();

const introspectionQuery = getIntrospectionQuery({
  descriptions: true,
  specifiedByUrl: true,
  directiveIsRepeatable: true,
  schemaDescription: true
});

function resolveEndpoint(endpoint?: string): string {
  const finalEndpoint = endpoint ?? config.graphqlEndpoint;
  if (!finalEndpoint) {
    throw new Error(
      "GraphQL endpoint is not defined. Provide an endpoint parameter or set GRAPHQL_ENDPOINT."
    );
  }
  return finalEndpoint;
}

function getClient(endpoint?: string): GraphQLClient {
  return new GraphQLClient(resolveEndpoint(endpoint), {
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    timeout: config.queryTimeout
  });
}

/**
 * Fetches and caches the GraphQL schema from a given endpoint
 */
async function getSchema(endpoint?: string): Promise<GraphQLSchema> {
  const resolvedEndpoint = resolveEndpoint(endpoint);
  if (schemaCache.has(resolvedEndpoint)) {
    return schemaCache.get(resolvedEndpoint)!;
  }

  try {
    const client = getClient(resolvedEndpoint);
    const data = await client.request<IntrospectionQuery>(introspectionQuery);
    const schema = buildClientSchema(data);
    if (config.enableSchemaCache) {
      schemaCache.set(resolvedEndpoint, schema);
    }
    return schema;
  } catch (error: any) {
    throw new Error(
      `Failed to fetch schema from ${resolvedEndpoint}: ${error.message}`
    );
  }
}

/**
 * Tool to introspect a GraphQL API and return its schema
 */
server.tool(
  "introspectGraphQL",
  "Retrieve the latest Books GraphQL schema so the model knows the available entry points and fields for book data.",
  {},
  async () => {
    try {
      const schema = await getSchema();
      const schemaString = printSchema(schema);
      return {
        content: [
          {
            type: "text",
            text: `# GraphQL Schema for ${resolveEndpoint()}\n\n\`\`\`graphql\n${schemaString}\n\`\`\``
          }
        ]
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Error introspecting GraphQL schema: ${error.message}`
          }
        ]
      };
    }
  }
);

/**
 * Tool to plan a GraphQL query by showing available fields
 */
server.tool(
  "planQuery",
  "Inspect a specific Books GraphQL type (e.g., Query, Book, Author) and list its fields, arguments, and descriptions to plan book-focused queries.",
  {
    type: z
      .string()
      .describe("The type to query (e.g., 'Query', 'Book', 'Author')")
  },
  async ({ type }) => {
    try {
      const schema = await getSchema();
      const typeInfo = schema.getType(type);
      
      if (!typeInfo) {
        return {
          content: [{
            type: "text",
            text: `Type '${type}' not found in the schema.`
          }]
        };
      }

      // Generate a simple markdown representation of the type
      let response = `# ${type} Fields\n\n`;
      
      if ('getFields' in typeInfo) {
        const fields = typeInfo.getFields();
        response += "## Available Fields\n\n";
        
        for (const [fieldName, field] of Object.entries(fields)) {
          response += `### ${fieldName}\n`;
          if (field.description) {
            response += `${field.description}\n\n`;
          }
          
          if (field.args && field.args.length > 0) {
            response += `**Arguments:**\n`;
            for (const arg of field.args) {
              response += `- ${arg.name}: ${arg.type.toString()}`;
              if (arg.description) {
                response += ` - ${arg.description}`;
              }
              response += '\n';
            }
          }
          response += '\n';
        }
      }

      return {
        content: [{
          type: "text",
          text: response
        }]
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Error planning query: ${error.message}`
        }]
      };
    }
  }
);

/**
 * Tool to execute a GraphQL query
 */
server.tool(
  "executeGraphQL",
  "Send an arbitrary Books GraphQL operation to the configured endpoint and return the raw JSON response for inspection.",
  {
    query: z.string().describe("The GraphQL query to execute"),
    variables: z.record(z.any()).optional().describe("Query variables"),
    operationName: z
      .string()
      .optional()
      .describe("Operation name for multi-operation documents")
  },
  async ({ query, variables = {}, operationName }) => {
    try {
      const client = getClient();
      const result = await client.request(query, variables, {
        "operation-name": operationName
      });

      return {
        content: [
          {
            type: "text",
            text: `# GraphQL Response\n\n\`\`\`json\n${JSON.stringify(result, null, 2)}\n\`\`\``
          }
        ]
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Error executing GraphQL query: ${error.message}`
          }
        ]
      };
    }
  }
);

// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Start the server
(async () => {
  try {
    await server.connect(transport);
    console.error('GraphQL MCP Server started');
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
})();
