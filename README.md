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

---

## 🧪 Test with MCP Inspector

1. **Start the server with MCP Inspector:**
   ```sh
   npx @modelcontextprotocol/inspector node dist/index.js
   ```
2. **Open MCP Inspector:**
   - Go to: [http://127.0.0.1:6274/](http://127.0.0.1:6274/)
3. **Try it out:**
   - Click: `Connect` → `Tools` → `List Tools` → `Add`
   - Enter two numbers and click `Run Tool`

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
   - Enter: `node <your_full_path_to>/dist/index.js`
   - Your tool status will appear in the output panel

3. **Try it out:**
   - In Copilot Chat, enter: `Add 2 and 5`
   - You’ll see your tool run by GitHub Copilot!

Enjoy building with MCP and GitHub Copilot On VS Code! 🚀