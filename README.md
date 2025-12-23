# 🚀 MCP Server (TypeScript)

A simple Model Context Protocol (MCP) server built with TypeScript. You can test this server using the MCP Inspector or integrate it with GitHub Copilot in VS Code.

---

## Quick Start

1. **Clone the repository**
   ```sh
   git clone https://github.com/transformsen/mcp-server.git
   ```

2. **Navigate to the project directory**
   ```sh
   cd mcp-server
   ```

3. **Install dependencies**
   ```sh
   npm install
   ```

4. **Build the project**
   ```sh
   npm run build
   ```

5. **Run the Books GraphQL MCP server**
   ```sh
   npm run dev:graphql
   ```
   This builds (if needed) and launches `dist/graphql-mcp.js`, which exposes tools for inspecting the Books GraphQL API.

---

## 🧪 Test with MCP Inspector

1. **Start the server with MCP Inspector:**
   ```sh
   npx @modelcontextprotocol/inspector node dist/graphql-mcp.js
   ```
2. **Open MCP Inspector:**
   - Go to: [http://127.0.0.1:6274/](http://127.0.0.1:6274/)
3. **Try it out:**
   - Click: `Connect` → `Tools` → `List Tools` → `Add`
   - Run `introspectGraphQL`, `planQuery`, or `executeGraphQL` to explore Books data

---

## 📚 Set up the Books GraphQL API

The MCP tools assume a Books GraphQL endpoint (default `http://localhost:8000/graphql`). Host it locally via the companion repo:

1. **Clone and enter the API project**
   ```sh
   git clone https://github.com/transformsen/books-graphql.git
   cd books-graphql
   ```
2. **Install dependencies and start the API** (see the API README for details)
   ```sh
   npm install
   npm run dev   # serves http://localhost:8000/graphql
   ```
3. **(Optional) Override the endpoint for the MCP server**
   ```sh
   GRAPHQL_ENDPOINT=http://localhost:8000/graphql npm run dev:graphql
   ```

Once the API is running, the MCP tools return live Books data.

---

## 🤖 Use with VS Code GitHub Copilot

1. **Install Extensions:**
   - [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
   - [GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat)
   - If you don’t have Copilot, try the [Free Tier](https://docs.github.com/en/copilot/managing-copilot/managing-copilot-as-an-individual-subscriber/getting-started-with-copilot-on-your-personal-account/about-individual-copilot-plans-and-benefits#github-copilot-free)

2. **Connect MCP Server in Copilot:**
   - Switch to Agent Mode
   - Go to `Tools`
   - Click `+ Add More Tools`
   - Select `+ Add MCP Server`
   - Enter: `node <your_full_path_to>/dist/graphql-mcp.js`
   - Your tool status will appear in the output panel

3. **Try it out:**
   - Ask Copilot: `Show me the Books GraphQL schema`
   - Use follow-up prompts with `planQuery` or `executeGraphQL` for specific book data

Enjoy building with MCP and GitHub Copilot On VS Code! 🚀