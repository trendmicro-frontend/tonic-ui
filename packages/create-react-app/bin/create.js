#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function createReactApp() {
  const projectName = process.argv[2];

  if (!projectName) {
    console.error('Please provide a project name.');
    console.log('Usage: npm create @tonic-ui/react-app my-app');
    process.exit(1);
  }

  const projectPath = path.resolve(process.cwd(), projectName);

  if (fs.existsSync(projectPath)) {
    console.error(`Directory "${projectName}" already exists.`);
    process.exit(1);
  }

  const templatePath = path.resolve(__dirname, '../templates/default');

  try {
    fs.cpSync(templatePath, projectPath, {
      recursive: true,
    });

    const packageJsonPath = path.join(projectPath, 'package.json');
    const packageJson = JSON.parse(
      fs.readFileSync(packageJsonPath, 'utf8'),
    );

    packageJson.name = path.basename(projectPath)
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, '-');

    fs.writeFileSync(
      packageJsonPath,
      `${JSON.stringify(packageJson, null, 2)}\n`,
    );

    console.log('\nTonic UI React application created successfully!');
    console.log('\nNext steps:');
    console.log(`  cd ${projectName}`);
    console.log('  npm install');
    console.log('  npm run dev\n');
  } catch (error) {
    console.error('Failed to create the application:', error.message);
    process.exit(1);
  }
}

createReactApp();