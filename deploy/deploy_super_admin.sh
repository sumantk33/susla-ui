#!/bin/bash

# Deploy Super-admin App to Firebase Hosting
# This script triggers the GitHub Actions workflow for deploying the super-admin app

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if GitHub CLI is installed
if ! command -v gh &> /dev/null; then
    print_error "GitHub CLI (gh) is not installed."
    echo "Please install it from: https://cli.github.com/"
    exit 1
fi

# Check if user is authenticated with GitHub CLI
if ! gh auth status &> /dev/null; then
    print_error "Not authenticated with GitHub CLI."
    echo "Please run: gh auth login"
    exit 1
fi

# Get repository information
REPO_OWNER=$(gh repo view --json owner -q .owner.login 2>/dev/null || echo "")
REPO_NAME=$(gh repo view --json name -q .name 2>/dev/null || echo "")

if [ -z "$REPO_OWNER" ] || [ -z "$REPO_NAME" ]; then
    print_error "Could not determine repository information."
    echo "Make sure you're in a git repository and GitHub CLI is configured."
    exit 1
fi

WORKFLOW_FILE="firebase-super-admin-hosting.yml"
WORKFLOW_NAME="Deploy Super-admin app to Firebase Hosting"

print_info "Repository: $REPO_OWNER/$REPO_NAME"
print_info "Workflow: $WORKFLOW_NAME"

# Get workflow ID from the workflow name
WORKFLOW_ID=$(gh workflow list --json name,id --jq ".[] | select(.name == \"$WORKFLOW_NAME\") | .id" 2>/dev/null || echo "")

# Check if we're on the master branch (required)
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "master" ]; then
    print_error "Deployment can only be triggered from the master branch."
    print_error "Current branch: $CURRENT_BRANCH"
    echo ""
    print_info "Please switch to master branch first:"
    echo "  git checkout master"
    exit 1
fi

print_info "Current branch: $CURRENT_BRANCH ✓"

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    print_warning "You have uncommitted changes in your working directory."
    print_warning "These changes may be overwritten when pulling from master."
    read -p "Do you want to stash them and continue? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Stashing uncommitted changes..."
        git stash push -m "Stashed before deployment $(date +%Y-%m-%d_%H:%M:%S)"
        STASHED=true
    else
        print_error "Please commit or stash your changes before deploying."
        exit 1
    fi
fi

# Pull latest changes from master
print_info "Pulling latest changes from master branch..."
if git pull origin master 2>&1; then
    print_info "Successfully pulled latest changes ✓"

    # Restore stashed changes if any
    if [ "$STASHED" = true ]; then
        print_info "Restoring stashed changes..."
        git stash pop 2>/dev/null || print_warning "No stashed changes to restore or conflicts occurred."
    fi
else
    print_error "Failed to pull latest changes from master."
    print_warning "You may want to resolve any conflicts before deploying."
    read -p "Do you want to continue anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_info "Deployment cancelled."
        exit 0
    fi
fi

# Verify workflow exists by checking for the workflow name in the list
if ! gh workflow list | grep -q "$WORKFLOW_NAME"; then
    print_error "Workflow '$WORKFLOW_NAME' not found."
    print_info "Available workflows:"
    gh workflow list
    exit 1
fi

if [ -n "$WORKFLOW_ID" ]; then
    print_info "Workflow ID: $WORKFLOW_ID ✓"
fi

# Trigger the workflow
print_info "Triggering workflow: $WORKFLOW_NAME"
print_info "This will deploy the super-admin app to Firebase Hosting..."

if gh workflow run "$WORKFLOW_FILE" --ref master 2>&1; then
    print_info "Workflow triggered successfully!"
    echo ""
    print_info "You can monitor the workflow run at:"
    echo "  https://github.com/$REPO_OWNER/$REPO_NAME/actions"
    echo ""
    print_info "To view the workflow run in real-time, run:"
    echo "  gh run watch"
else
    print_error "Failed to trigger workflow."
    exit 1
fi
