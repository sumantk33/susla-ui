# Deployment Scripts

This directory contains scripts for deploying applications.

## deploy_school.sh

Triggers the GitHub Actions workflow to deploy the school app to Firebase Hosting.

### Prerequisites

1. **GitHub CLI (gh)** must be installed
   ```bash
   # macOS
   brew install gh
   
   # Linux
   # Follow instructions at https://cli.github.com/
   ```

2. **Authenticate with GitHub CLI**
   ```bash
   gh auth login
   ```

### Usage

**Important:** The deployment can only be triggered from the `master` branch.

From the project root directory:

```bash
# Make sure you're on master branch
git checkout master

# Run the deployment script
./deploy/deploy_school.sh
```

Or from anywhere:

```bash
cd /path/to/susla-ui
git checkout master
./deploy/deploy_school.sh
```

### What it does

1. Checks if GitHub CLI is installed and authenticated
2. Verifies you're on the `master` branch (required)
3. Verifies the workflow exists
4. Triggers the "Deploy School app to Firebase Hosting" workflow
5. Provides a link to monitor the deployment

### Monitoring the deployment

After running the script, you can:

- View the workflow run in the browser (link provided by the script)
- Watch the workflow in real-time:
  ```bash
  gh run watch
  ```
- List recent workflow runs:
  ```bash
  gh run list --workflow=firebase-hosting.yml
  ```

### Notes

- **The deployment can only be triggered from the `master` branch** - the script will exit with an error if you're on any other branch
- The workflow requires the same secrets configured in GitHub Actions (FIREBASE_SERVICE_ACCOUNT, etc.)
- Make sure your local master branch is up to date before deploying

