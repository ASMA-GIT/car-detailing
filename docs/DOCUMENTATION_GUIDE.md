# Documentation Guide

This folder contains project documentation that is kept up-to-date with the codebase. This guide explains how to maintain and update project documentation.

## Files

- **STRUCTURE.md** - Current project folder structure and organization guide

## Keeping Documentation Updated

The `STRUCTURE.md` file should be updated whenever significant changes are made to the project structure. To update it:

### Manual Update
1. Review the current folder structure
2. Update `STRUCTURE.md` to reflect any new folders, files, or organizational changes
3. Update the file count summary and directory breakdown sections

### Automated Update (Recommended)
Run the update script to automatically regenerate the structure documentation:

```bash
npm run docs:update-structure
```

Or manually run:
```bash
node scripts/update-structure-docs.js
```

## Documentation Guidelines

1. **Keep it current** - Update documentation when making structural changes
2. **Be descriptive** - Explain the purpose of each directory and important files
3. **Include examples** - Show code examples where helpful
4. **Note dependencies** - Mention required packages and setup steps
5. **Update file counts** - Keep the summary section accurate

## Adding New Documentation

When adding new documentation files:

1. Place them in this `docs/` folder
2. Add a reference in this guide
3. Follow the same update guidelines
4. Use clear, descriptive filenames

