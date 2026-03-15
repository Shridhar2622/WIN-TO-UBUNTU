import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const distPath = path.resolve('dist');
const repoUrl = 'https://github.com/Shridhar2622/chatting-app.git';

console.log('Building project...');
execSync('npm run build', { stdio: 'inherit' });

console.log('Deploying to gh-pages...');
process.chdir(distPath);

try {
    execSync('git init', { stdio: 'inherit' });
    execSync('git checkout -b gh-pages', { stdio: 'inherit' });
    execSync('git add -A', { stdio: 'inherit' });
    execSync('git commit -m "deploy"', { stdio: 'inherit' });
    execSync(`git remote add origin ${repoUrl}`, { stdio: 'inherit' });
    execSync('git push -f origin gh-pages', { stdio: 'inherit' });
    console.log('Deployment successful!');
} catch (error) {
    console.error('Deployment failed:', error);
}
