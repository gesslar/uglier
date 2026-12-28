/**
 * @file eslint-config-uglier - A composable ESLint configuration system
 *
 * @description
 * This module provides a flexible, composable approach to ESLint configuration
 * using named config blocks that can be mixed and matched for different
 * project types and environments.
 *
 * @example
 * // Basic usage with default configs
 * import uglify from "@gesslar/uglier"
 *
 * export default [
 *   ...uglify({
 *     with: ["lints-js", "lints-jsdoc"]
 *   })
 * ]
 *
 * @example
 * // Tauri project with custom file patterns
 * import uglify from "@gesslar/uglier"
 *
 * export default [
 *   ...uglify({
 *     with: ["lints-js", "lints-jsdoc", "tauri"],
 *     options: {
 *       "lints-js": { files: ["src/**\/*.js"] },
 *       "tauri": { files: ["src/**\/*.js"] }
 *     }
 *   })
 * ]
 *
 * @example
 * // Using without to exclude configs
 * import uglify from "@gesslar/uglier"
 *
 * export default [
 *   ...uglify({
 *     with: ["lints-js", "lints-jsdoc", "node"],
 *     without: ["lints-jsdoc"],  // Exclude JSDoc rules
 *   })
 * ]
 *
 * @example
 * // Override specific rules
 * import uglify from "@gesslar/uglier"
 *
 * export default [
 *   ...uglify({
 *     with: ["lints-js"],
 *     options: {
 *       "lints-js": {
 *         indent: 4,
 *         maxLen: 120,
 *         overrides: {
 *           "@stylistic/semi": ["error", "always"]
 *         }
 *       }
 *     }
 *   })
 * ]
 *
 * available-configs
 *
 * - lints-js: Core stylistic rules (indent, spacing, quotes, etc.)
 * - lints-jsdoc: JSDoc documentation requirements
 * - languageOptions: Base ECMAScript language configuration
 * - web: Browser globals (window, document, etc.)
 * - node: Node.js globals (process, require, fetch, Headers)
 * - react: React globals (browser + React, ReactDOM)
 * - tauri: Tauri app globals (browser + __TAURI__)
 * - vscode-extension: VSCode extension API (acquireVsCodeApi)
 * - cjs-override: CommonJS file handling (.cjs files)
 * - mjs-override: ES Module file handling (.mjs files)
 */
export type ConfigName = "lints-js" | "lints-jsdoc" | "languageOptions" | "web" | "node" | "react" | "docusaurus" | "starlight" | "tauri" | "vscode-extension" | "cjs-override" | "mjs-override";
export type RuleEntry = ("off" | "warn" | "error" | 0 | 1 | 2 | [("off" | "warn" | "error" | 0 | 1 | 2), ...Array<unknown>]);
export type RuleOverrides = {
    [ruleName: string]: RuleEntry;
};
export type LintsJsOptions = {
    /**
     * - Glob patterns for files to lint
     */
    files?: string | Array<string>;
    /**
     * - Glob patterns for files to ignore
     */
    ignores?: string | Array<string>;
    /**
     * - Indentation width (default: 2)
     */
    indent?: number;
    /**
     * - Maximum line length (default: 80)
     */
    maxLen?: number;
    /**
     * - ESLint rule overrides
     */
    overrides?: RuleOverrides;
};
export type LintsJsdocOptions = {
    /**
     * - Glob patterns for files to lint
     */
    files?: string | Array<string>;
    /**
     * - Glob patterns for files to ignore
     */
    ignores?: string | Array<string>;
    /**
     * - ESLint rule overrides
     */
    overrides?: RuleOverrides;
};
export type LanguageOptionsOptions = {
    /**
     * - ECMAScript version (default: "latest")
     */
    ecmaVersion?: string | number;
    /**
     * - Source type (default: "module")
     */
    sourceType?: "module" | "script" | "commonjs";
    /**
     * - Extra global variables
     */
    additionalGlobals?: {
        [name: string]: "readonly" | "writable" | "off";
    };
};
export type EnvironmentOptions = {
    /**
     * - Glob patterns for files to lint
     */
    files?: string | Array<string>;
    /**
     * - Glob patterns for files to ignore
     */
    ignores?: string | Array<string>;
    /**
     * - Extra global variables
     */
    additionalGlobals?: {
        [name: string]: "readonly" | "writable" | "off";
    };
};
export type ModuleOverrideOptions = {
    /**
     * - Glob patterns for files to lint
     */
    files?: string | Array<string>;
    /**
     * - Glob patterns for files to ignore
     */
    ignores?: string | Array<string>;
};
export type PerConfigOptions = {
    "lints-js"?: LintsJsOptions;
    "lints-jsdoc"?: LintsJsdocOptions;
    languageOptions?: LanguageOptionsOptions;
    web?: EnvironmentOptions;
    node?: EnvironmentOptions;
    react?: EnvironmentOptions;
    docusaurus?: EnvironmentOptions;
    starlight?: EnvironmentOptions;
    tauri?: EnvironmentOptions;
    "vscode-extension"?: EnvironmentOptions;
    "cjs-override"?: ModuleOverrideOptions;
    "mjs-override"?: ModuleOverrideOptions;
};
export type UglierOptions = {
    /**
     * - Config names to include (default: ["lints-js", "lints-jsdoc"])
     */
    with?: Array<ConfigName>;
    /**
     * - Config names to exclude (higher precedence than `with`)
     */
    without?: Array<ConfigName>;
    /**
     * - Per-config options
     */
    options?: PerConfigOptions;
};
export type FlatConfig = {
    /**
     * - Config name for debugging
     */
    name?: string;
    /**
     * - Glob patterns for files this config applies to
     */
    files?: Array<string | string[]>;
    /**
     * - Glob patterns for files to ignore
     */
    ignores?: Array<string>;
    /**
     * - ESLint plugins
     */
    plugins?: {
        [pluginName: string]: object;
    };
    /**
     * - ESLint rules
     */
    rules?: {
        [ruleName: string]: RuleEntry;
    };
    /**
     * - Language options
     */
    languageOptions?: object;
    /**
     * - Shared settings
     */
    settings?: object;
};
/**
 * Compose ESLint configuration from named config blocks
 *
 * @param {UglierOptions} [options] - Composition options
 * @returns {Array<FlatConfig>} ESLint flat config array
 */
export default function (options?: UglierOptions): Array<FlatConfig>;
/**
 * All available config block names
 *
 * @type {Array<ConfigName>}
 */
export declare const availableConfigs: Array<ConfigName>;
