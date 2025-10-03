# Changesets Workflow Guide

This project now uses [Changesets](https://github.com/changesets/changesets) for version management and publishing.

## How to Release

### 1. Make your changes
Edit your code as normal.

### 2. Add a changeset
When you're ready to release, create a changeset:

```bash
npx changeset
```

This will:
- Ask you what type of change this is (patch/minor/major)
- Ask for a summary of the changes
- Create a changeset file in `.changeset/`

### 3. Commit and push
```bash
git add .
git commit -m "Add new feature"
git push origin main
```

### 4. Automatic release process
When you push to main:

1. **If there are changesets**: GitHub Actions will create a "Release" pull request that:
   - Bumps the version in `package.json`
   - Updates `CHANGELOG.md`
   - Removes consumed changeset files

2. **When you merge the Release PR**: GitHub Actions will:
   - Publish the package to npm
   - Create a GitHub release with the changelog

## Types of Changes

- **patch**: Bug fixes, small changes (1.0.0 → 1.0.1)
- **minor**: New features, backwards compatible (1.0.0 → 1.1.0)  
- **major**: Breaking changes (1.0.0 → 2.0.0)

## Manual Publishing (if needed)

You can also run the release process manually:

```bash
# Update versions and changelog
npm run version-packages

# Build and publish
npm run release
```

## Benefits

- 📝 Automatic changelog generation
- 🔄 Semantic versioning
- 📦 Automated publishing
- 🔀 Release pull requests for review
- 📋 Clear change tracking

## Setup Complete

✅ Changesets installed and configured  
✅ GitHub Actions workflow updated  
✅ Package.json scripts added  
✅ Example changeset created and consumed  

You're ready to use the new workflow!