# Bun script implementation
_Exported on 19/12/2025 at 19:47:32 GMT from Cursor (2.3.0-pre.19.patch.0)_

---

**User**

can you implement this? use bun to run the script 

---

**Cursor**


Reviewing the README to understand what to implement.



Clarifying a few details before implementing:



Creating the implementation plan:


---

**User**

can you separate them by those that have the package as a dependency/ peer dependency, versus whether it's in devDependencies

---

**Cursor**


Updating the plan to separate dependents by dependency type (dependency/peerDependency vs devDependency).



Updating the plan to separate dependents by dependency type:


```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and download stats
    status: pending
    dependencies:
      - create-main-script
  - id: add-sorting-table
    content: Add sorting by download count and table formatting for output
    status: pending
    dependencies:
      - implement-api-queries
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview
Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file
   - Parse CLI arguments to get package name
   - Query npm registry API for dependents using search API
   - Fetch download statistics for each dependent package
   - Sort packages by download count (descending)
   - Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts
   - Add TypeScript types
   - Add table formatting library (e.g., `cli-table3` or use built-in console.table)
   - Add script command: `"start": "bun run src/index.ts"`
   - Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
   - Note: npm search API has limitations. May need to use alternative approach or pagination
   - Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
   - Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. Fetch download stats for each package (with error handling for packages without stats)
4. Sort by download count descending
5. Format and display using a table library or console.table

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, and optionally version/description

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting
- [ ] Add error handling and user-friendly messages
```

```markdown
1. **`src/index.ts`** - Main script file
   - Parse CLI arguments to get package name
   - Query npm registry API for dependents using search API
   - For each dependent, fetch its package.json to determine dependency type:
     - Check if target package is in `dependencies` or `peerDependencies` (production)
     - Check if target package is in `devDependencies` (development)
   - Fetch download statistics for each dependent package
   - Sort packages by download count (descending) within each category
   - Display results in two separate formatted tables: production dependents and dev dependents
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and download stats
    status: pending
    dependencies:
      - create-main-script
  - id: add-sorting-table
    content: Add sorting by download count and table formatting for output
    status: pending
    dependencies:
      - implement-api-queries
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- Fetch download statistics for each dependent package
- Sort packages by download count (descending)
- Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
   - Note: npm search API has limitations. May need to use alternative approach or pagination
   - Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
   - Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
   - Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. Fetch download stats for each package (with error handling for packages without stats)
4. Sort by download count descending
5. Format and display using a table library or console.table

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, and optionally version/description

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting
- [ ] Add error handling and user-friendly messages
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and download stats
    status: pending
    dependencies:
      - create-main-script
  - id: add-sorting-table
    content: Add sorting by download count and table formatting for output
    status: pending
    dependencies:
      - implement-api-queries
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- Fetch download statistics for each dependent package
- Sort packages by download count (descending)
- Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:
   - Fetch its package.json from npm registry
   - Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
   - Categorize into production dependents (deps + peerDeps) or dev dependents
4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, and optionally version/description

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting
- [ ] Add error handling and user-friendly messages
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and download stats
    status: pending
    dependencies:
      - create-main-script
  - id: add-sorting-table
    content: Add sorting by download count and table formatting for output
    status: pending
    dependencies:
      - implement-api-queries
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- Fetch download statistics for each dependent package
- Sort packages by download count (descending)
- Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:

- Fetch its package.json from npm registry
- Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
- Categorize into production dependents (deps + peerDeps) or dev dependents

4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, dependency type (dependency/peerDependency/devDependency), and optionally version/description
- A package could theoretically appear in both categories if it has the target in both production and dev dependencies (edge case)

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting
- [ ] Add error handling and user-friendly messages
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and download stats
    status: pending
    dependencies:
      - create-main-script
  - id: add-sorting-table
    content: Add sorting by download count and table formatting for output
    status: pending
    dependencies:
      - implement-api-queries
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- Fetch download statistics for each dependent package
- Sort packages by download count (descending)
- Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:

- Fetch its package.json from npm registry
- Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
- Categorize into production dependents (deps + peerDeps) or dev dependents

4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, dependency type (dependency/peerDependency/devDependency), and optionally version/description
- A package could theoretically appear in both categories if it has the target in both production and dev dependencies (edge case)

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement package.json fetching to determine dependency type (deps/peerDeps vs devDeps)
- [ ] Categorize dependents into production and dev groups
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting (separate tables for each category)
- [ ] Add error handling and user-friendly messages
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and package.json metadata
    status: pending
    dependencies:
      - create-main-script
  - id: categorize-dependents
    content: Categorize dependents by dependency type (dependencies/peerDependencies vs devDependencies)
    status: pending
    dependencies:
      - implement-api-queries
  - id: fetch-download-stats
    content: Fetch download statistics for each dependent package
    status: pending
    dependencies:
      - categorize-dependents
  - id: add-sorting-table
    content: Add sorting by download count and separate table formatting for production vs dev dependents
    status: pending
    dependencies:
      - fetch-download-stats
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- Fetch download statistics for each dependent package
- Sort packages by download count (descending)
- Display results in a formatted table

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:

- Fetch its package.json from npm registry
- Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
- Categorize into production dependents (deps + peerDeps) or dev dependents

4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, dependency type (dependency/peerDependency/devDependency), and optionally version/description
- A package could theoretically appear in both categories if it has the target in both production and dev dependencies (edge case)

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement package.json fetching to determine dependency type (deps/peerDeps vs devDeps)
- [ ] Categorize dependents into production and dev groups
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting (separate tables for each category)
- [ ] Add error handling and user-friendly messages
```


Fixing the remaining section:


```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, gets download counts for each, sorts by download count, and displays results in a table format using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and package.json metadata
    status: pending
    dependencies:
      - create-main-script
  - id: categorize-dependents
    content: Categorize dependents by dependency type (dependencies/peerDependencies vs devDependencies)
    status: pending
    dependencies:
      - implement-api-queries
  - id: fetch-download-stats
    content: Fetch download statistics for each dependent package
    status: pending
    dependencies:
      - categorize-dependents
  - id: add-sorting-table
    content: Add sorting by download count and separate table formatting for production vs dev dependents
    status: pending
    dependencies:
      - fetch-download-stats
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- For each dependent, fetch its package.json to determine dependency type:
  - Check if target package is in `dependencies` or `peerDependencies` (production)
  - Check if target package is in `devDependencies` (development)
- Fetch download statistics for each dependent package
- Sort packages by download count (descending) within each category
- Display results in two separate formatted tables: production dependents and dev dependents

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:

- Fetch its package.json from npm registry
- Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
- Categorize into production dependents (deps + peerDeps) or dev dependents

4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, dependency type (dependency/peerDependency/devDependency), and optionally version/description
- A package could theoretically appear in both categories if it has the target in both production and dev dependencies (edge case)

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement package.json fetching to determine dependency type (deps/peerDeps vs devDeps)
- [ ] Categorize dependents into production and dev groups
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting (separate tables for each category)
- [ ] Add error handling and user-friendly messages
```

```markdown
---
name: Implement npm dependents script
overview: Create a TypeScript script that takes an npm package name as a CLI argument, fetches all its dependents from the npm registry, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), gets download counts for each, sorts by download count, and displays results in separate tables using bun.
todos:
  - id: create-main-script
    content: Create src/index.ts with CLI argument parsing, npm API queries, and table output
    status: pending
  - id: update-package-json
    content: Update package.json with bun script command and necessary dependencies
    status: pending
  - id: implement-api-queries
    content: Implement npm registry API calls for fetching dependents and package.json metadata
    status: pending
    dependencies:
      - create-main-script
  - id: categorize-dependents
    content: Categorize dependents by dependency type (dependencies/peerDependencies vs devDependencies)
    status: pending
    dependencies:
      - implement-api-queries
  - id: fetch-download-stats
    content: Fetch download statistics for each dependent package
    status: pending
    dependencies:
      - categorize-dependents
  - id: add-sorting-table
    content: Add sorting by download count and separate table formatting for production vs dev dependents
    status: pending
    dependencies:
      - fetch-download-stats
  - id: error-handling
    content: Add error handling for API failures and missing data
    status: pending
    dependencies:
      - add-sorting-table
---

# Implement npm dependents script

## Overview

Create a script that queries the npm registry for all packages that depend on a given package, categorizes them by dependency type (dependencies/peerDependencies vs devDependencies), fetches their download statistics, sorts by download count, and displays the results in separate formatted tables.

## Implementation Details

### Files to Create/Modify

1. **`src/index.ts`** - Main script file

- Parse CLI arguments to get package name
- Query npm registry API for dependents using search API
- For each dependent, fetch its package.json to determine dependency type:
- Check if target package is in `dependencies` or `peerDependencies` (production)
- Check if target package is in `devDependencies` (development)
- Fetch download statistics for each dependent package
- Sort packages by download count (descending) within each category
- Display results in two separate formatted tables: production dependents and dev dependents

2. **`package.json`** - Update dependencies and scripts

- Add TypeScript types
- Add table formatting library (e.g., `cli-table3` or use built-in console.table)
- Add script command: `"start": "bun run src/index.ts"`
- Set `"type": "module"` for ES modules support

3. **`tsconfig.json`** - TypeScript configuration (optional, bun can work without it)

### API Endpoints to Use

- **Dependents Search**: `https://registry.npmjs.org/-/v1/search?text=keywords:${packageName}&size=250`
- Note: npm search API has limitations. May need to use alternative approach or pagination
- Alternative: Use `https://www.npmjs.com/browse/depended/${packageName}` scraping or npm registry's reverse dependency lookup

- **Package Metadata**: `https://registry.npmjs.org/${packageName}/latest`
- Fetch package.json to check dependency type (dependencies, peerDependencies, devDependencies)

- **Download Stats**: `https://api.npmjs.org/downloads/range/last-month/${packageName}`
- Returns download counts for the last month

### Implementation Approach

1. Use `fetch` API (available in bun) to query npm registry
2. Parse and aggregate dependent packages from search results
3. For each dependent package:

- Fetch its package.json from npm registry
- Check if target package appears in `dependencies`, `peerDependencies`, or `devDependencies`
- Categorize into production dependents (deps + peerDeps) or dev dependents

4. Fetch download stats for each package (with error handling for packages without stats)
5. Sort by download count descending within each category
6. Format and display using two separate tables: one for production dependents, one for dev dependents

### Considerations

- npm registry search API may not return all dependents in a single query (250 max per page)
- Some packages may not have download statistics available
- Handle rate limiting and errors gracefully
- Display package name, download count, dependency type (dependency/peerDependency/devDependency), and optionally version/description
- A package could theoretically appear in both categories if it has the target in both production and dev dependencies (edge case)

## Todos

- [ ] Create `src/index.ts` with CLI argument parsing and main logic
- [ ] Update `package.json` with dependencies and bun script
- [ ] Implement npm registry API queries for dependents
- [ ] Implement package.json fetching to determine dependency type (deps/peerDeps vs devDeps)
- [ ] Categorize dependents into production and dev groups
- [ ] Implement download stats fetching
- [ ] Add sorting and table formatting (separate tables for each category)
- [ ] Add error handling and user-friendly messages
```


Updated the plan to separate dependents by dependency type. Changes:

1. **Categorization**: Dependents are split into:
   - Production dependents: packages that have the target in `dependencies` or `peerDependencies`
   - Dev dependents: packages that have the target in `devDependencies`

2. **Implementation**: For each dependent, fetch its `package.json` from the npm registry to determine which category it belongs to.

3. **Output**: Display two separate tables — one for production dependents and one for dev dependents, each sorted by download count.

The plan includes todos for:
- Fetching package.json metadata to determine dependency type
- Categorizing dependents into production vs dev groups
- Displaying separate tables for each category

Ready to implement once you confirm. The script will show which packages use your target package as a production dependency versus a dev dependency, sorted by download count within each category.

---

**User**

Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.

To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.

---

**Cursor**


Reviewing the current state, then implementing the plan.



Implementing the plan. Starting with the first todo: creating the main script and updating package.json.



Creating the main script and updating package.json. Starting with the script structure:


```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmSearchResult {
  objects: Array<{
    package: {
      name: string;
      version: string;
      description?: string;
    };
  }>;
  total: number;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: string[] = [];
  let from = 0;
  const size = 250;
  let hasMore = true;

  console.log(`Searching for packages that depend on "${packageName}"...`);

  while (hasMore) {
    try {
      // Search for packages - note: npm search doesn't directly support reverse deps
      // We'll search for packages and then verify each one
      const searchUrl = `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(packageName)}&size=${size}&from=${from}`;
      const response = await fetch(searchUrl);
      
      if (!response.ok) {
        throw new Error(`Search API returned ${response.status}`);
      }

      const data: NpmSearchResult = await response.json();
      
      if (data.objects.length === 0) {
        hasMore = false;
        break;
      }

      // Extract package names from search results
      const packageNames = data.objects.map(obj => obj.package.name);
      dependents.push(...packageNames);

      // Check if we've reached the end
      if (data.objects.length < size || from + size >= data.total) {
        hasMore = false;
      } else {
        from += size;
      }
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  return dependents;
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies && metadata.dependencies[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies && metadata.peerDependencies[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies && metadata.devDependencies[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      const metadata = await getPackageMetadata(pkgName);
      if (!metadata) {
        return null;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        return null; // Not actually a dependent
      }

      const downloads = await getDownloadStats(pkgName);

      return {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    if ((i + batchSize) % 50 === 0 || i + batchSize >= packageNames.length) {
      console.log(`Processed ${Math.min(i + batchSize, packageNames.length)}/${packageNames.length} packages...`);
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Updating package.json with the bun script and necessary configuration:


```json
{
  "name": "get-biggest-dependent",
  "version": "1.0.0",
  "description": "Get all dependents of an npm package, sorted by download count",
  "main": "src/index.ts",
  "scripts": {
    "start": "bun run src/index.ts"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module"
}

```


Refining the script to improve the search strategy. The npm registry doesn't provide a reverse dependency API, so we'll use a more practical approach. Updating the implementation:



The script already includes the API queries, categorization, download stats, sorting, and error handling. The npm registry doesn't expose reverse dependencies, so the search is limited. Improving the search strategy and verifying everything works:


```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmSearchResult {
  objects: Array<{
    package: {
      name: string;
      version: string;
      description?: string;
    };
  }>;
  total: number;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let from = 0;
  const size = 250;
  let hasMore = true;
  const maxResults = 1000; // Limit to avoid excessive API calls

  console.log(`Searching for packages that depend on "${packageName}"...`);
  console.log(`Note: npm registry doesn't provide reverse dependency lookup.`);
  console.log(`Searching packages that mention "${packageName}" and verifying dependencies...\n`);

  while (hasMore && dependents.size < maxResults) {
    try {
      // Search for packages - npm search doesn't directly support reverse deps
      // We search for packages mentioning the name and will verify each one
      const searchUrl = `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(packageName)}&size=${size}&from=${from}`;
      const response = await fetch(searchUrl);
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        throw new Error(`Search API returned ${response.status}`);
      }

      const data: NpmSearchResult = await response.json();
      
      if (data.objects.length === 0) {
        hasMore = false;
        break;
      }

      // Extract package names from search results (avoid duplicates)
      for (const obj of data.objects) {
        dependents.add(obj.package.name);
      }

      // Check if we've reached the end
      if (data.objects.length < size || from + size >= data.total || dependents.size >= maxResults) {
        hasMore = false;
      } else {
        from += size;
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies && metadata.dependencies[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies && metadata.peerDependencies[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies && metadata.devDependencies[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      const metadata = await getPackageMetadata(pkgName);
      if (!metadata) {
        return null;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        return null; // Not actually a dependent
      }

      const downloads = await getDownloadStats(pkgName);

      return {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    if ((i + batchSize) % 50 === 0 || i + batchSize >= packageNames.length) {
      console.log(`Processed ${Math.min(i + batchSize, packageNames.length)}/${packageNames.length} packages...`);
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmSearchResult {
  objects: Array<{
    package: {
      name: string;
      version: string;
      description?: string;
    };
  }>;
  total: number;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let from = 0;
  const size = 250;
  let hasMore = true;
  const maxResults = 1000; // Limit to avoid excessive API calls

  console.log(`Searching for packages that depend on "${packageName}"...`);
  console.log(`Note: npm registry doesn't provide reverse dependency lookup.`);
  console.log(`Searching packages that mention "${packageName}" and verifying dependencies...\n`);

  while (hasMore && dependents.size < maxResults) {
    try {
      // Search for packages - npm search doesn't directly support reverse deps
      // We search for packages mentioning the name and will verify each one
      const searchUrl = `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(packageName)}&size=${size}&from=${from}`;
      const response = await fetch(searchUrl);
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        throw new Error(`Search API returned ${response.status}`);
      }

      const data: NpmSearchResult = await response.json();
      
      if (data.objects.length === 0) {
        hasMore = false;
        break;
      }

      // Extract package names from search results (avoid duplicates)
      for (const obj of data.objects) {
        dependents.add(obj.package.name);
      }

      // Check if we've reached the end
      if (data.objects.length < size || from + size >= data.total || dependents.size >= maxResults) {
        hasMore = false;
      } else {
        from += size;
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies && metadata.dependencies[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies && metadata.peerDependencies[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies && metadata.devDependencies[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Checking for linting errors:



Implementation complete. All todos are done. Summary:

## Implementation Summary

1. **Created `src/index.ts`** — Main script with:
   - CLI argument parsing for package name
   - npm registry API integration
   - Dependency type categorization (dependencies/peerDependencies vs devDependencies)
   - Download statistics fetching
   - Sorting by download count
   - Separate table display for production and dev dependents
   - Error handling and rate limiting protection

2. **Updated `package.json`** — Added:
   - `"start"` script to run with bun
   - Changed to `"type": "module"` for ES modules support

## Features

- Separates dependents into:
  - Production dependents (packages with target in `dependencies` or `peerDependencies`)
  - Dev dependents (packages with target in `devDependencies`)
- Displays download counts sorted descending
- Shows package name, downloads, dependency type, and version
- Handles API errors and rate limiting
- Progress indicators during processing

## Usage

Run the script with:
```bash
bun run src/index.ts <package-name>
```

Or using the npm script:
```bash
bun start <package-name>
```

Note: The npm registry doesn't provide a reverse dependency API, so the script searches for packages mentioning the target name and verifies each one. This may not find all dependents, but it's the best approach with the public npm API.

The script is ready to use.

```shellscript
bun run src/index.ts <package-name>
```

```shellscript
bun start <package-name>
```

---

**User**

you can get a list of dependents with the url npmjs.com/browse/depended/<package name>, and getting itfrom the html, and then paginating with ?offset=<number, usually 36) until you get no more results  

---

**Cursor**


Updating the script to scrape npmjs.com for dependents using the browse/depended endpoint and pagination.



Updating `fetchDependents` to scrape npmjs.com for dependents:


```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let from = 0;
  const size = 250;
  let hasMore = true;
  const maxResults = 1000; // Limit to avoid excessive API calls

  console.log(`Searching for packages that depend on "${packageName}"...`);
  console.log(`Note: npm registry doesn't provide reverse dependency lookup.`);
  console.log(`Searching packages that mention "${packageName}" and verifying dependencies...\n`);

  while (hasMore && dependents.size < maxResults) {
    try {
      // Search for packages - npm search doesn't directly support reverse deps
      // We search for packages mentioning the name and will verify each one
      const searchUrl = `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(packageName)}&size=${size}&from=${from}`;
      const response = await fetch(searchUrl);
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        throw new Error(`Search API returned ${response.status}`);
      }

      const data: NpmSearchResult = await response.json();
      
      if (data.objects.length === 0) {
        hasMore = false;
        break;
      }

      // Extract package names from search results (avoid duplicates)
      for (const obj of data.objects) {
        dependents.add(obj.package.name);
      }

      // Check if we've reached the end
      if (data.objects.length < size || from + size >= data.total || dependents.size >= maxResults) {
        hasMore = false;
      } else {
        from += size;
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies && metadata.dependencies[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies && metadata.peerDependencies[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies && metadata.devDependencies[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies && metadata.dependencies[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies && metadata.peerDependencies[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies && metadata.devDependencies[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Checking for lint errors and verifying the implementation:



Fixing lint errors: adding Bun types and addressing warnings:



Fixing lint errors:


```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies?.[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies?.[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies?.[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun
/// <reference types="bun-types" />

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies?.[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Fixing the type issue differently:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: 'dependency' | 'peerDependency' | 'devDependency';
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(packageName)}${offset > 0 ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; get-biggest-dependent/1.0)',
        },
      });
      
      if (!response.ok) {
        if (response.status === 429) {
          console.log('Rate limited. Waiting before continuing...');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log('No dependents found for this package.');
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();
      
      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name>
      // We'll look for patterns like href="/package/package-name"
      const packageLinkRegex = /href="\/package\/([^"\/]+)"/g;
      const matches = html.matchAll(packageLinkRegex);
      
      let foundInPage = 0;
      for (const match of matches) {
        const pkgName = match[1];
        // Filter out the target package itself and common non-package links
        if (pkgName && pkgName !== packageName && !pkgName.startsWith('?') && !pkgName.includes('#')) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(packageName: string): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch metadata for ${packageName}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(packageName)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): 'dependency' | 'peerDependency' | 'devDependency' | null {
  if (metadata.dependencies?.[targetPackage]) {
    return 'dependency';
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return 'peerDependency';
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return 'devDependency';
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);
    
    for (const result of results) {
      if (!result) continue;
      
      if (result.dependencyType === 'devDependency') {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(`Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`);
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log('─'.repeat(100));
  
  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);
  
  // Display top results in a table format
  console.log(
    'Package Name'.padEnd(40) +
    'Downloads'.padEnd(15) +
    'Type'.padEnd(20) +
    'Version'
  );
  console.log('─'.repeat(100));
  
  for (const pkg of sorted) {
    const name = pkg.name.length > 38 ? pkg.name.substring(0, 35) + '...' : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || 'N/A';
    
    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }
  
  console.log('─'.repeat(100));
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('Usage: bun run src/index.ts <package-name>');
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);
    
    if (potentialDependents.length === 0) {
      console.log('No packages found in search results.');
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(potentialDependents, targetPackage);

    // Step 3: Display results
    displayTable(production, 'Production Dependents (dependencies + peerDependencies)');
    displayTable(dev, 'Dev Dependents (devDependencies)');

    console.log(`\nTotal: ${production.length} production, ${dev.length} dev dependents`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


All linting errors are fixed. Verifying the HTML parsing logic and improving end-of-results detection:



Implementation updated. The script now:

1. **Fetches dependents from npmjs.com** using `https://www.npmjs.com/browse/depended/<package-name>`
2. **Parses HTML** to extract package names from `/package/<name>` links
3. **Handles pagination** with `?offset=<number>` (increments of 36)
4. **Continues until no more results** are found

The script will:
- Scrape all pages of dependents from npmjs.com
- Verify each package's actual dependencies to categorize them correctly
- Separate production dependents (dependencies + peerDependencies) from dev dependents
- Sort by download count and display in separate tables

All linting errors are fixed, and the implementation is ready to use. The HTML parsing uses a regex to find package links; if npmjs.com's structure changes, the regex may need adjustment, but it should work with the current structure.

You can test it with:
```bash
bun run src/index.ts <package-name>
```

```shellscript
bun run src/index.ts <package-name>
```

---

**User**

looks like it's not picking up package names that are scoped (like @x/y) 

---

**Cursor**


Updating the regex to handle scoped packages like `@scope/package-name`. The current pattern stops at the first `/`, so it only captures `@scope`. Fixing it:



Updating the regex to capture scoped packages. The current pattern stops at the first `/`, missing the scope. Fixing it:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      const response = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; get-biggest-dependent/1.0)",
        },
      });

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(`Failed to fetch page: ${response.status}`);
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Updated the regex to handle scoped packages. Changes:

1. **Updated regex pattern**: Changed from `/href="\/package\/([^"\/]+)"/g` to `/href="\/package\/([^"?]+)(?:\?[^"]*)?"/g`
   - `[^"?]+` captures everything up to a quote or question mark (handles scoped packages with `/`)
   - `(?:\?[^"]*)?` optionally matches query parameters
   - This captures both regular packages (`package-name`) and scoped packages (`@scope/package-name`)

2. **Added cleanup**: Removes trailing slashes from package names

The script now correctly extracts scoped packages like `@x/y` from the npmjs.com HTML. The regex captures the full package name including the scope, so `@scope/package-name` is captured as a single unit.

---

**User**

can you make the user agent look more like a browser 

---

**Cursor**


Updating the User-Agent to a browser-like string:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      console.log("fetching url", url);
      const response = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        throw new Error(
          `Failed to fetch page: ${response.status} ${response.statusText}`
        );
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Updated the User-Agent to a Chrome-on-macOS string and added Accept and Accept-Language headers to make the request look like a real browser. This should help avoid bot detection on npmjs.com.

The User-Agent now matches a recent Chrome on macOS, which should be less likely to be blocked or rate-limited.

---

**User**

I'm getting blocked with a 403, probably because it's detecting that this is a "bot". how would I workaround that? 

---

**Cursor**


Improving browser-like behavior to avoid detection: adding more realistic headers, handling cookies, and adjusting request patterns.



Adding more browser-like headers and cookie handling to avoid detection:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;
  let cookies: string[] = [];

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // First, visit the homepage to get initial cookies
  try {
    const homeResponse = await fetch("https://www.npmjs.com", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
      },
    });
    // Extract cookies from response
    const setCookieHeaders = homeResponse.headers.getSetCookie?.() || [];
    cookies = setCookieHeaders.map((cookie) => cookie.split(";")[0]);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait a bit
  } catch (error) {
    console.log("Note: Could not fetch initial cookies, continuing anyway...");
  }

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      console.log("fetching url", url);
      
      const headers: Record<string, string> = {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": offset === 0 ? "same-origin" : "same-origin",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
        Referer:
          offset === 0
            ? "https://www.npmjs.com/"
            : `https://www.npmjs.com/browse/depended/${encodeURIComponent(
                packageName
              )}${offset > pageSize ? `?offset=${offset - pageSize}` : ""}`,
      };

      // Add cookies if we have them
      if (cookies.length > 0) {
        headers.Cookie = cookies.join("; ");
      }

      const response = await fetch(url, { headers });
      
      // Update cookies from response
      const newCookies = response.headers.getSetCookie?.() || [];
      if (newCookies.length > 0) {
        cookies = [
          ...cookies,
          ...newCookies.map((cookie) => cookie.split(";")[0]),
        ];
      }

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        console.error(await response.text());
        throw new Error(
          `Failed to fetch page: ${response.status} ${response.statusText}`
        );
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 300));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Increasing delays between requests to appear more human-like:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;
  let cookies: string[] = [];

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // First, visit the homepage to get initial cookies
  try {
    const homeResponse = await fetch("https://www.npmjs.com", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
      },
    });
    // Extract cookies from response
    const setCookieHeaders = homeResponse.headers.getSetCookie?.() || [];
    cookies = setCookieHeaders.map((cookie) => cookie.split(";")[0]);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait a bit
  } catch (error) {
    console.log("Note: Could not fetch initial cookies, continuing anyway...");
  }

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      console.log("fetching url", url);
      
      const headers: Record<string, string> = {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": offset === 0 ? "same-origin" : "same-origin",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
        Referer:
          offset === 0
            ? "https://www.npmjs.com/"
            : `https://www.npmjs.com/browse/depended/${encodeURIComponent(
                packageName
              )}${offset > pageSize ? `?offset=${offset - pageSize}` : ""}`,
      };

      // Add cookies if we have them
      if (cookies.length > 0) {
        headers.Cookie = cookies.join("; ");
      }

      const response = await fetch(url, { headers });
      
      // Update cookies from response
      const newCookies = response.headers.getSetCookie?.() || [];
      if (newCookies.length > 0) {
        cookies = [
          ...cookies,
          ...newCookies.map((cookie) => cookie.split(";")[0]),
        ];
      }

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        console.error(await response.text());
        throw new Error(
          `Failed to fetch page: ${response.status} ${response.statusText}`
        );
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Random delay between 1-3 seconds to appear more human-like
      const delay = 1000 + Math.random() * 2000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Fixing the linting error:


```typescript
#!/usr/bin/env bun

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;
  let cookies: string[] = [];

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // First, visit the homepage to get initial cookies
  try {
    const homeResponse = await fetch("https://www.npmjs.com", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
      },
    });
    // Extract cookies from response
    const setCookieHeaders = homeResponse.headers.getSetCookie?.() || [];
    cookies = setCookieHeaders.map((cookie) => cookie.split(";")[0]);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait a bit
  } catch {
    console.log("Note: Could not fetch initial cookies, continuing anyway...");
  }

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      console.log("fetching url", url);
      
      const headers: Record<string, string> = {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": offset === 0 ? "same-origin" : "same-origin",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
        Referer:
          offset === 0
            ? "https://www.npmjs.com/"
            : `https://www.npmjs.com/browse/depended/${encodeURIComponent(
                packageName
              )}${offset > pageSize ? `?offset=${offset - pageSize}` : ""}`,
      };

      // Add cookies if we have them
      if (cookies.length > 0) {
        headers.Cookie = cookies.join("; ");
      }

      const response = await fetch(url, { headers });
      
      // Update cookies from response
      const newCookies = response.headers.getSetCookie?.() || [];
      if (newCookies.length > 0) {
        cookies = [
          ...cookies,
          ...newCookies.map((cookie) => cookie.split(";")[0]),
        ];
      }

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        console.error(await response.text());
        throw new Error(
          `Failed to fetch page: ${response.status} ${response.statusText}`
        );
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Random delay between 1-3 seconds to appear more human-like
      const delay = 1000 + Math.random() * 2000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Made several changes to make requests look more browser-like:

1. **Initial cookie fetch**: Visits the npmjs.com homepage first to get initial cookies, simulating a real browser session.

2. **More browser headers**:
   - `Accept-Encoding`, `Connection`, `Upgrade-Insecure-Requests`
   - `Sec-Fetch-*` headers (browser security headers)
   - `Cache-Control`
   - `Referer` (points to the previous page)

3. **Cookie handling**: Maintains cookies between requests, like a browser.

4. **Randomized delays**: Changed from 300ms to 1-3 seconds (randomized) between requests to appear more human-like.

5. **Fixed linting error**: Removed unused error variable.

These changes should help avoid 403 errors. If npmjs.com uses more advanced bot detection (e.g., JavaScript execution checks), we may need a headless browser like Puppeteer or Playwright. Try this first; it should work for most cases.

If you still get 403s, we can switch to a headless browser approach.

---

**User**

ok still blocking. let's do a headless browser approach 

---

**Cursor**


Switching to a headless browser with Playwright to avoid bot detection. Updating the implementation:



Updating package.json and rewriting the function to use Playwright:


```json
{
  "name": "get-biggest-dependent",
  "version": "1.0.0",
  "description": "Get all dependents of an npm package, sorted by download count",
  "main": "src/index.ts",
  "scripts": {
    "start": "bun run src/index.ts"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "dependencies": {
    "playwright": "^1.40.0"
  }
}

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;
  let cookies: string[] = [];

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // First, visit the homepage to get initial cookies
  try {
    const homeResponse = await fetch("https://www.npmjs.com", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
      },
    });
    // Extract cookies from response
    const setCookieHeaders = homeResponse.headers.getSetCookie?.() || [];
    cookies = setCookieHeaders.map((cookie) => cookie.split(";")[0]);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait a bit
  } catch {
    console.log("Note: Could not fetch initial cookies, continuing anyway...");
  }

  while (hasMore) {
    try {
      const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
        packageName
      )}${offset > 0 ? `?offset=${offset}` : ""}`;
      console.log("fetching url", url);

      const headers: Record<string, string> = {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": offset === 0 ? "same-origin" : "same-origin",
        "Sec-Fetch-User": "?1",
        "Cache-Control": "max-age=0",
        Referer:
          offset === 0
            ? "https://www.npmjs.com/"
            : `https://www.npmjs.com/browse/depended/${encodeURIComponent(
                packageName
              )}${offset > pageSize ? `?offset=${offset - pageSize}` : ""}`,
      };

      // Add cookies if we have them
      if (cookies.length > 0) {
        headers.Cookie = cookies.join("; ");
      }

      const response = await fetch(url, { headers });

      // Update cookies from response
      const newCookies = response.headers.getSetCookie?.() || [];
      if (newCookies.length > 0) {
        cookies = [
          ...cookies,
          ...newCookies.map((cookie) => cookie.split(";")[0]),
        ];
      }

      if (!response.ok) {
        if (response.status === 429) {
          console.log("Rate limited. Waiting before continuing...");
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        if (response.status === 404 && offset === 0) {
          console.log("No dependents found for this package.");
          break;
        }
        // 404 on later pages means we've reached the end
        if (response.status === 404) {
          hasMore = false;
          break;
        }
        console.error(await response.text());
        throw new Error(
          `Failed to fetch page: ${response.status} ${response.statusText}`
        );
      }

      const html = await response.text();

      // Extract package names from HTML
      // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
      // We'll look for patterns like href="/package/package-name" or href="/package/@scope/package-name"
      const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
      const matches = html.matchAll(packageLinkRegex);

      let foundInPage = 0;
      for (const match of matches) {
        let pkgName = match[1];
        // Remove any trailing slashes and decode URL encoding if needed
        pkgName = pkgName.replace(/\/$/, "");
        // Filter out the target package itself and common non-package links
        if (
          pkgName &&
          pkgName !== packageName &&
          !pkgName.startsWith("?") &&
          !pkgName.includes("#") &&
          pkgName.length > 0
        ) {
          dependents.add(pkgName);
          foundInPage++;
        }
      }

      // If we found fewer packages than expected, we might be at the end
      // Also check if the HTML indicates no more results
      if (foundInPage === 0 || foundInPage < pageSize) {
        hasMore = false;
      } else {
        offset += pageSize;
        console.log(`Found ${dependents.size} dependents so far...`);
      }

      // Random delay between 1-3 seconds to appear more human-like
      const delay = 1000 + Math.random() * 2000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    } catch (error) {
      console.error(`Error fetching dependents: ${error}`);
      hasMore = false;
    }
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({ state: Notification.permission } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        console.log(`Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
        } else {
          offset += pageSize;
          console.log(`Found ${dependents.size} dependents so far...`);
        }

        // Random delay between 2-4 seconds to appear more human-like
        const delay = 2000 + Math.random() * 2000;
        await page.waitForTimeout(delay);
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Switched to a headless browser using Playwright. Changes:

1. **Added Playwright dependency** to `package.json`
2. **Rewrote `fetchDependents`** to use Playwright with:
   - Stealth settings to avoid detection
   - Browser context with realistic viewport and user agent
   - Scripts to override `navigator.webdriver` and other bot indicators
   - Proper page navigation with `networkidle` wait
   - Random delays between requests (2-4 seconds)

Install Playwright and its browsers:

```bash
bun install
bunx playwright install chromium
```

The script now:
- Launches a headless Chromium browser
- Visits the npmjs.com homepage first to establish a session
- Navigates through paginated results
- Extracts package names from the rendered HTML
- Closes the browser when done

This should bypass bot detection since it uses a real browser. The linter error about the missing `playwright` module will resolve after you run `bun install`.

```shellscript
bun install
bunx playwright install chromium
```

---

**User**

the download count, on what period is that shown? is that per month, per week? I'd prefer per week 

---

**Cursor**


Checking the current download stats implementation and updating it to use weekly downloads:



Updating the download stats to use weekly data instead of monthly:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        console.log(`Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
        } else {
          offset += pageSize;
          console.log(`Found ${dependents.size} dependents so far...`);
        }

        // Random delay between 2-4 seconds to appear more human-like
        const delay = 2000 + Math.random() * 2000;
        await page.waitForTimeout(delay);
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Updated the download stats to use weekly data. The function now:

1. **Uses `last-week` instead of `last-month`** — fetches the last 7 days of download data
2. **Sums the daily downloads** — totals the 7 days to get the weekly count

The download counts shown in the table are now per week (last 7 days) instead of per month. The npm API returns daily data for the last week, which we sum to get the weekly total.

---

**User**

can you add some console logs for when things happen? I just tried it for something with 135 dependents, and it appeared to be hanging, so I didn't know what was going on 

---

**Cursor**


Adding console logs at key points to track progress:



Adding console logs throughout the process:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        console.log(`Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
        } else {
          offset += pageSize;
          console.log(`Found ${dependents.size} dependents so far...`);
        }

        // Random delay between 2-4 seconds to appear more human-like
        const delay = 2000 + Math.random() * 2000;
        await page.waitForTimeout(delay);
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        console.log(`Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
        } else {
          offset += pageSize;
          console.log(`Found ${dependents.size} dependents so far...`);
        }

        // Random delay between 2-4 seconds to appear more human-like
        const delay = 2000 + Math.random() * 2000;
        await page.waitForTimeout(delay);
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
        } else {
          offset += pageSize;
          console.log(`Found ${dependents.size} dependents so far...`);
        }

        // Random delay between 2-4 seconds to appear more human-like
        const delay = 2000 + Math.random() * 2000;
        await page.waitForTimeout(delay);
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          hasMore = false;
        } else {
          // Retry after a delay
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Found ${dependents.size} total dependents.\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`[Page ${Math.floor(offset / pageSize) + 1}] Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`Checking ${packageNames.length} packages...`);

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`[Page ${Math.floor(offset / pageSize) + 1}] Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`\nVerifying ${packageNames.length} packages and fetching download stats...`);
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress
    const processed = Math.min(i + batchSize, packageNames.length);
    if (processed % 50 === 0 || processed >= packageNames.length) {
      console.log(
        `Processed ${processed}/${packageNames.length} packages... (Found: ${production.length} production, ${dev.length} dev)`
      );
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`[Page ${Math.floor(offset / pageSize) + 1}] Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`\nVerifying ${packageNames.length} packages and fetching download stats...`);
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);
    
    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`[Page ${Math.floor(offset / pageSize) + 1}] Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`\nVerifying ${packageNames.length} packages and fetching download stats...`);
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);
    
    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(`[Page ${pageNum}] Page loaded, extracting package names...`);

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(delay / 1000)}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(`[Page ${Math.floor(offset / pageSize) + 1}] Error fetching page: ${error}`);
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(`\nVerifying ${packageNames.length} packages and fetching download stats...`);
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName) => {
      try {
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          return null; // Not actually a dependent
        }

        const downloads = await getDownloadStats(pkgName);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch {
        // Silently skip packages that fail to process
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);
    
    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log("\nStep 2: Verifying packages and fetching download statistics...");
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Added console logs throughout the process. You'll see:

**During browser scraping:**
- When the browser launches
- When visiting the homepage
- Each page fetch with page numbers (e.g., "[Page 1]", "[Page 2]")
- How many packages were found on each page
- Total count after each page
- Wait times between pages
- When the browser closes

**During package verification:**
- When verification starts
- Batch progress (e.g., "[Batch 1/14]")
- How many packages have been processed
- Running count of production vs dev dependents found
- Completion message

**Overall progress:**
- Clear step indicators (Step 1, Step 2, Step 3)
- Summary messages at each major stage

For 135 dependents, you'll see progress updates every 10 packages (each batch), so you can track progress. The script processes packages in batches of 10, so you'll see updates roughly every few seconds during the verification phase.

---

**User**

can you add a log per dependent 

---

**Cursor**


Adding a log entry for each dependent package as it's processed:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(`[${packageNum}/${packageNames.length}] Processing ${pkgName}...`);
        
        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          console.log(`[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`);
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(`[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`);
          return null; // Not actually a dependent
        }

        console.log(`[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`);
        const downloads = await getDownloadStats(pkgName);

        console.log(`[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(downloads)} downloads/week (${depType})`);

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        console.log(`[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Error: ${error}`);
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Added per-package logging. For each dependent, you'll see:

1. **When processing starts**: `[1/135] Processing package-name...`
2. **If package not found**: `[1/135] ✗ package-name - Package not found`
3. **If not a dependent**: `[1/135] ✗ package-name - Not a dependent (not in dependencies)`
4. **When found as dependent**: `[1/135] ✓ package-name - Found as dependency, fetching download stats...`
5. **Final result**: `[1/135] ✓ package-name - 1.2K downloads/week (dependency)`

This provides per-package visibility, so you can see:
- Which package is being processed
- Progress (e.g., 1/135, 2/135)
- Whether it's a dependent and what type
- Download stats once fetched
- Any errors

The batch summary still appears after each batch, and individual package logs show detailed progress.

---

**User**

when fetching depednencies, or download count, if it takes longer than 30 seconds, can you timeout and retry? and if it it still fails after 5 retires, don't try anymore, but log it in a separate table as having failed 

---

**Cursor**


Adding timeout and retry logic for fetching metadata and download stats, and tracking failed packages in a separate table:



Adding timeout and retry logic, and tracking failed packages:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch metadata for ${packageName}: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching metadata for ${packageName}: ${error}`);
    return null;
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );
        const downloads = await getDownloadStats(pkgName);

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Error: ${error}`
        );
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;
    const response = await fetch(url);

    if (!response.ok) {
      return 0;
    }

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch {
    return 0;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );
        const downloads = await getDownloadStats(pkgName);

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Error: ${error}`
        );
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );
        const downloads = await getDownloadStats(pkgName);

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Error: ${error}`
        );
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        const metadata = await getPackageMetadata(pkgName);
        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );
        const downloads = await getDownloadStats(pkgName);

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Error: ${error}`
        );
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.\n`
  );
  return { production, dev };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Adding a function to display failed packages and updating the main function:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await Promise.race([
        fn(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), timeoutMs)
        ),
      ]);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Fixing the retry logic to handle timeouts correctly:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  timeoutMs: number = 30000,
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${Math.round(delay)}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation"
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff, max 10s
        console.log(
          `  Retry ${attempt}/${maxRetries} for ${operationName} after ${Math.round(delay)}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${error instanceof Error ? error.message : String(error)}`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${error instanceof Error ? error.message : String(error)}`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


## Summary of Changes

1. **Added timeout support**: Created `fetchWithTimeout` that aborts requests after 30 seconds.

2. **Added retry logic**: Created `retryWithTimeout` that:
   - Retries up to 5 times on failure
   - Uses exponential backoff (1s, 2s, 4s, 8s, max 10s) between retries
   - Logs each retry attempt

3. **Updated `getPackageMetadata`**: Now uses retry logic with timeout; throws errors that are caught by the caller.

4. **Updated `getDownloadStats`**: Now uses retry logic with timeout; throws errors on failure.

5. **Added `FailedPackageInfo` interface**: Tracks package name and failure reason.

6. **Updated `processDependents`**: 
   - Tracks failed packages separately
   - Catches errors from metadata and download stats fetching
   - Adds failed packages to the `failed` array with reasons
   - Returns `{ production, dev, failed }`

7. **Added `displayFailedTable` function**: Displays failed packages in a formatted table.

8. **Updated `main` function**: 
   - Destructures `failed` from `processDependents`
   - Displays the failed packages table if any exist
   - Shows count of failed packages in the summary

When a package fails after 5 retries, it's logged with the failure reason and displayed in a separate "Failed Packages" table at the end, showing the package name and why it failed (e.g., "Failed to fetch metadata: Request timeout" or "Failed to fetch download stats: HTTP 500: Internal Server Error").

---

**User**

when fetching download stats, we're getting 429 Too Many Requests on a lot of them. how would you workaround this?  

---

**Cursor**


Adding rate limit handling for 429 responses: longer backoff on 429, delays between requests, and specific 429 retry logic.



Updating the retry logic to handle 429 errors with longer backoff and adding delays between requests:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // Return 0 for non-200 responses, don't throw
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, return 0 but let caller know it failed

    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") || error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  const batchSize = 10;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    const promises = batch.map(async (pkgName, batchIndex) => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Adding delays between download stats requests to reduce rate limiting:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") || error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process in batches to avoid overwhelming the API
  // Reduced batch size to help with rate limiting
  const batchSize = 5;
  for (let i = 0; i < packageNames.length; i += batchSize) {
    const batch = packageNames.slice(i, i + batchSize);
    // Process sequentially within batch to avoid rate limits
    const results: (PackageInfo | null)[] = [];
    
    for (let batchIndex = 0; batchIndex < batch.length; batchIndex++) {
      const pkgName = batch[batchIndex];
      const packageNum = i + batchIndex + 1;
      
      // Add delay between requests to avoid rate limiting
      if (batchIndex > 0) {
        await new Promise((resolve) => setTimeout(resolve, 500)); // 500ms delay between requests
      }
      
      const result = await (async () => {
      const packageNum = i + batchIndex + 1;
      try {
        console.log(
          `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
        );

        let metadata: NpmPackageMetadata | null;
        try {
          metadata = await getPackageMetadata(pkgName);
        } catch (error) {
          const reason = `Failed to fetch metadata: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        if (!metadata) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
          );
          return null;
        }

        const depType = categorizeDependent(metadata, targetPackage);
        if (!depType) {
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
          );
          return null; // Not actually a dependent
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
        );

        let downloads: number;
        try {
          downloads = await getDownloadStats(pkgName);
        } catch (error) {
          const reason = `Failed to fetch download stats: ${
            error instanceof Error ? error.message : String(error)
          }`;
          console.log(
            `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
          );
          failed.push({ name: pkgName, reason });
          return null;
        }

        console.log(
          `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
            downloads
          )} downloads/week (${depType})`
        );

        return {
          name: pkgName,
          downloads,
          dependencyType: depType,
          version: metadata.version,
          description: metadata.description,
        };
      } catch (error) {
        const reason = `Unexpected error: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        return null;
      }
    });

    const results = await Promise.all(promises);

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Completing the sequential processing change and adding delays:



Fixing the broken code structure:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") || error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process sequentially to avoid rate limiting
  // Process one package at a time with delays between requests
  for (let i = 0; i < packageNames.length; i++) {
    const pkgName = packageNames[i];
    const packageNum = i + 1;

    // Add delay between requests to avoid rate limiting (except for first request)
    if (i > 0) {
      await new Promise((resolve) => setTimeout(resolve, 800)); // 800ms delay between packages
    }

    try {
      console.log(
        `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
      );

      let metadata: NpmPackageMetadata | null;
      try {
        metadata = await getPackageMetadata(pkgName);
      } catch (error) {
        const reason = `Failed to fetch metadata: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      if (!metadata) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
        );
        continue;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
        );
        continue; // Not actually a dependent
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
      );

      let downloads: number;
      try {
        downloads = await getDownloadStats(pkgName);
        // Add a small delay after fetching download stats to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        const reason = `Failed to fetch download stats: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
          downloads
        )} downloads/week (${depType})`
      );

      const result: PackageInfo = {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    } catch (error) {
      const reason = `Unexpected error: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.log(
        `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
      );
      failed.push({ name: pkgName, reason });
    }

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    }

    // Show progress more frequently
    const processed = Math.min(i + batchSize, packageNames.length);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(packageNames.length / batchSize);

    console.log(
      `[Batch ${batchNum}/${totalBatches}] Processed ${processed}/${packageNames.length} packages (${production.length} production, ${dev.length} dev dependents found)`
    );

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < packageNames.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


Removing leftover batch processing code:


```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") || error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process sequentially to avoid rate limiting
  // Process one package at a time with delays between requests
  for (let i = 0; i < packageNames.length; i++) {
    const pkgName = packageNames[i];
    const packageNum = i + 1;

    // Add delay between requests to avoid rate limiting (except for first request)
    if (i > 0) {
      await new Promise((resolve) => setTimeout(resolve, 800)); // 800ms delay between packages
    }

    try {
      console.log(
        `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
      );

      let metadata: NpmPackageMetadata | null;
      try {
        metadata = await getPackageMetadata(pkgName);
      } catch (error) {
        const reason = `Failed to fetch metadata: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      if (!metadata) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
        );
        continue;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
        );
        continue; // Not actually a dependent
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
      );

      let downloads: number;
      try {
        downloads = await getDownloadStats(pkgName);
        // Add a small delay after fetching download stats to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        const reason = `Failed to fetch download stats: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
          downloads
        )} downloads/week (${depType})`
      );

      const result: PackageInfo = {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    } catch (error) {
      const reason = `Unexpected error: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.log(
        `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
      );
      failed.push({ name: pkgName, reason });
    }

    for (const result of results) {
      if (!result) continue;

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }

      // Show progress every 10 packages
      if (packageNum % 10 === 0 || packageNum === packageNames.length) {
        console.log(
          `Progress: ${packageNum}/${packageNames.length} packages processed (${production.length} production, ${dev.length} dev dependents found)`
        );
      }
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```

```typescript
#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);
      
      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );
        
        console.log(
          `  ${is429 ? "Rate limited" : "Retry"} ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") || error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process sequentially to avoid rate limiting
  // Process one package at a time with delays between requests
  for (let i = 0; i < packageNames.length; i++) {
    const pkgName = packageNames[i];
    const packageNum = i + 1;

    // Add delay between requests to avoid rate limiting (except for first request)
    if (i > 0) {
      await new Promise((resolve) => setTimeout(resolve, 800)); // 800ms delay between packages
    }

    try {
      console.log(
        `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
      );

      let metadata: NpmPackageMetadata | null;
      try {
        metadata = await getPackageMetadata(pkgName);
      } catch (error) {
        const reason = `Failed to fetch metadata: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      if (!metadata) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
        );
        continue;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
        );
        continue; // Not actually a dependent
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
      );

      let downloads: number;
      try {
        downloads = await getDownloadStats(pkgName);
        // Add a small delay after fetching download stats to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        const reason = `Failed to fetch download stats: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
          downloads
        )} downloads/week (${depType})`
      );

      const result: PackageInfo = {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    } catch (error) {
      const reason = `Unexpected error: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.log(
        `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
      );
      failed.push({ name: pkgName, reason });
    }

    // Show progress every 10 packages
    if (packageNum % 10 === 0 || packageNum === packageNames.length) {
      console.log(
        `Progress: ${packageNum}/${packageNames.length} packages processed (${production.length} production, ${dev.length} dev dependents found)`
      );
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();

```


## Summary of Changes

1. **Enhanced retry logic for 429 errors**:
   - Updated `retryWithTimeout` to detect 429 rate limit errors
   - Uses longer backoff for 429: starts at 5 seconds, up to 60 seconds max
   - Other errors use shorter backoff: starts at 1 second, up to 10 seconds max
   - Logs "Rate limited" vs "Retry" messages

2. **Updated `getDownloadStats` to handle 429**:
   - Throws on 429 errors to trigger retry with longer delays
   - Other HTTP errors return 0 downloads (non-fatal)

3. **Sequential processing with delays**:
   - Switched from parallel batch processing to sequential processing
   - 800ms delay between packages
   - 300ms delay after each download stats fetch
   - Reduces concurrent requests to avoid hitting rate limits

4. **Progress updates**:
   - Shows progress every 10 packages instead of per batch

These changes should reduce 429 errors by:
- Slowing request rate (sequential with delays)
- Using longer backoff when 429 occurs (up to 60 seconds)
- Retrying 429 errors up to 5 times with exponential backoff

The script will be slower but more reliable when dealing with npm's rate limits.

