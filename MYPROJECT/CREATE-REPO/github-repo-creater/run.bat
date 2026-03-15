@echo off
:: Navigate to the project directory where the script and node_modules are located
cd /d "C:\Users\21302\OneDrive\Desktop\Desktop\SHIFT\MYPROJECT\CREATE-REPO\github-repo-creater"

:: Run the CLI tool
node "dist\cli.js" %*

:: Pause to see output (removed if you want it to close immediately)
pause
