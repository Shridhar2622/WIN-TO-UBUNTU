#!/usr/bin/env node
import * as readline from "readline";
import axios from "axios";
import * as keytar from "keytar";

const SERVICE_NAME = "github-repo-creator";
const ACCOUNT_NAME = "github";

// Token Resolution: Env -> Keytar -> Prompt
async function resolveToken(): Promise<string> {
    // 1. Environment Variable
    if (process.env.GITHUB_TOKEN) {
        return process.env.GITHUB_TOKEN;
    }

    // 2. Secure Storage (Keytar)
    try {
        const storedToken = await keytar.getPassword(SERVICE_NAME, ACCOUNT_NAME);
        if (storedToken) {
            return storedToken;
        }
    } catch (err) {
        // Ignore keytar errors (e.g. if not available)
    }

    // 3. Prompt User
    console.log("🔒 GitHub Token not found.");
    console.log("Please enter your Personal Access Token (stored securely in OS Keychain).");

    const token = await question("Token: ");
    if (!token.trim()) {
        throw new Error("Token is required.");
    }

    // Store securely
    await keytar.setPassword(SERVICE_NAME, ACCOUNT_NAME, token);
    console.log("✅ Token saved securely.");
    return token;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function question(query: string): Promise<string> {
    return new Promise((resolve) => rl.question(query, resolve));
}

async function main() {
    try {
        const token = await resolveToken();
        const args = process.argv.slice(2);

        // Parse arguments
        const interactiveFlag = args.includes("-y") || args.includes("--yes") || args.includes("-i");
        const positionalArgs = args.filter(arg => !arg.startsWith("-"));

        let name = positionalArgs[0];
        let description = "";
        let isPrivate = false;
        let autoInit = false;
        let gotoCreate = false;

        const isQuickMode = name && !interactiveFlag;

        if (isQuickMode) {
            console.log(`🚀 Quick Create: ${name} (Public, No README)`);
        } else {
            // Interactive Mode
            console.log("\n🚀 GitHub Repo Creator CLI 🚀\n");

            let inputName = name;
            if (!inputName) {
                // Parse input from the prompt
                const rawInput = await question("Repository Name: ");
                const parts = rawInput.trim().split(/\s+/);
                inputName = parts[0];

                // Check if user typed -y inside the prompt
                if (parts.includes("-y") || parts.includes("--yes")) {
                    // Force interactive mode behavior (continue asking)
                    console.log("📝 Interactive Mode detected.");
                } else if (inputName) {
                    // Quick Mode behavior (user typed just name)
                    console.log(`🚀 Quick Create: ${inputName} (Public, No README)`);
                    name = inputName;
                    isPrivate = false;
                    autoInit = false;
                    // Skip the rest of the questions
                    gotoCreate = true;
                }
            } else {
                console.log(`Repository Name: ${name}`);
            }

            if (!inputName.trim()) throw new Error("Repository Name is required.");
            name = inputName;

            if (!gotoCreate) {
                description = await question("Description (optional): ");

                console.log("Visibility: (1) Public (2) Private");
                const visChoice = await question("Select [1/2]: ");
                isPrivate = visChoice.trim() === "2";

                console.log("Add README: (y/n)");
                const readmeChoice = await question("Select [y/n]: ");
                autoInit = readmeChoice.toLowerCase().startsWith("y");
            }
        }

        console.log("\nCreating repository...");

        const data = {
            name,
            description,
            private: isPrivate,
            auto_init: autoInit,
        };

        const res = await axios.post("https://api.github.com/user/repos", data, {
            headers: {
                Authorization: `Bearer ${token}`,
                "X-GitHub-Api-Version": "2022-11-28",
                Accept: "application/vnd.github+json",
            },
        });

        console.log(`\n✅ Repository created successfully!`);
        console.log(`🔗 URL: ${res.data.html_url}\n`);

    } catch (err: any) {
        console.error("\n❌ Error:");
        if (axios.isAxiosError(err)) {
            if (err.response?.status === 401) {
                console.error("Invalid Token. The stored token has been invalid/expired.");
                console.error("Clearing stored token... Please run the command again to enter a new token.");
                await keytar.deletePassword(SERVICE_NAME, ACCOUNT_NAME);
            } else {
                console.error(`Error ${err.response?.status}: ${err.response?.statusText}`);
                console.error("Details:", JSON.stringify(err.response?.data, null, 2));
            }
        } else {
            console.error(err.message);
        }
    } finally {
        rl.close();
        // Only pause if spawned from VS Code extension
        if (process.env.VSCODE_EXTENSION_CONTEXT) {
            console.log("Press any key to exit...");
            process.stdin.setRawMode(true);
            process.stdin.resume();
            process.stdin.on("data", process.exit.bind(process, 0));
        }
    }
}

main();
