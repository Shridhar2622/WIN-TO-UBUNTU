import * as vscode from "vscode";
import * as path from "path";

export function activate(context: vscode.ExtensionContext) {
  const command = vscode.commands.registerCommand(
    "repoCreator.createRepo",
    async () => {
      await runRepoCreator(context);
    }
  );

  context.subscriptions.push(command);
}

export function deactivate() { }

async function getToken(context: vscode.ExtensionContext): Promise<string> {
  let token = await context.secrets.get("githubToken");

  if (!token) {
    const choice = await vscode.window.showInformationMessage(
      "You are new here. To create GitHub repositories, a Personal Access Token is required.",
      "Open Token Page",
      "I have a token"
    );

    if (choice === "Open Token Page") {
      vscode.env.openExternal(
        vscode.Uri.parse("https://github.com/settings/tokens/new")
      );
      vscode.window.showInformationMessage(
        "Create a token with: All repositories + Contents, Metadata & Administration permissions."
      );
    }

    token = await vscode.window.showInputBox({
      prompt: "Paste your GitHub Personal Access Token",
      password: true,
      ignoreFocusOut: true,
    });

    if (!token) {
      throw new Error("GitHub token is required to continue.");
    }

    await context.secrets.store("githubToken", token);
  }

  return token;
}

async function runRepoCreator(context: vscode.ExtensionContext) {
  try {
    const token = await getToken(context);

    // Path to the compiled CLI script
    const cliPath = path.join(context.extensionPath, "dist", "cli.js");

    const terminal = vscode.window.createTerminal({
      name: "GitHub Repo Creator",
      env: {
        GITHUB_TOKEN: token,
        VSCODE_EXTENSION_CONTEXT: "true"
      },
    });

    terminal.show();
    terminal.sendText(`node "${cliPath}"`);

  } catch (e: any) {
    vscode.window.showErrorMessage(e.message || "Something went wrong.");
  }
}

