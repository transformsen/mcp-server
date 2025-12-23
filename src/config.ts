// Configuration for the GraphQL MCP server
export const config = {
  // Default GraphQL endpoint - can be overridden via environment variables
  graphqlEndpoint: process.env.GRAPHQL_ENDPOINT || 'http://localhost:8000/graphql',
  
  // Default query timeout in milliseconds
  queryTimeout: 30000,
  
  // Enable/disable schema caching
  enableSchemaCache: true
};

export default config;
