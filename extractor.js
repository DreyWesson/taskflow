// const fs = require('fs');
// const path = require('path');

// function removeComments(code, fileExtension) {
//     // Normalize extension to lowercase
//     fileExtension = fileExtension.toLowerCase();

//     // Language-specific comment removal mappings
//     const commentStyles = {
//         // Programming Languages
//         '.js': [
//             { multiline: /\/\*[\s\S]*?\*\//g, single: /\/\/.*$/gm }
//         ],
//         '.ts': [
//             { multiline: /\/\*[\s\S]*?\*\//g, single: /\/\/.*$/gm }
//         ],
//         '.java': [
//             { multiline: /\/\*[\s\S]*?\*\//g, single: /\/\/.*$/gm }
//         ],
//         '.c': [
//             { multiline: /\/\*[\s\S]*?\*\//g, single: /\/\/.*$/gm }
//         ],
//         '.cpp': [
//             { multiline: /\/\*[\s\S]*?\*\//g, single: /\/\/.*$/gm }
//         ],
//         '.py': [
//             { single: /#.*$/gm, multiline: /'''[\s\S]*?'''/g }
//         ],
//         '.rb': [
//             { single: /#.*$/gm }
//         ],
//         '.sql': [
//             { single: /--.*$/gm, multiline: /\/\*[\s\S]*?\*\//g }
//         ],

//         // Configuration and Markup
//         '.json': [],  // No comments to remove
//         '.yml': [
//             { single: /#.*$/gm }
//         ],
//         '.yaml': [
//             { single: /#.*$/gm }
//         ],
//         '.dockerfile': [
//             { single: /#.*$/gm }
//         ],
//         '.dockerignore': [
//             { single: /#.*$/gm }
//         ],
//         '.env': [
//             { single: /#.*$/gm }
//         ],
//         '.md': [
//             { multiline: /<!--[\s\S]*?-->/g }
//         ],
//         '.html': [
//             { multiline: /<!--[\s\S]*?-->/g }
//         ],
//         '.css': [
//             { multiline: /\/\*[\s\S]*?\*\//g }
//         ]
//     };

//     // Get comment removal rules for the file type
//     const rules = commentStyles[fileExtension] || [];

//     // Apply each rule
//     rules.forEach(rule => {
//         if (rule.multiline) {
//             code = code.replace(rule.multiline, '');
//         }
//         if (rule.single) {
//             code = code.replace(rule.single, '');
//         }
//     });

//     // Remove any remaining excess whitespace
//     code = code.replace(/^\s*[\r\n]/gm, '');
    
//     return code.trim();
// }

// function readFolderContents(folderPath, outputFile, options = {}) {
//     const {
//         excludeHidden = true,
//         excludePatterns = [/node_modules/, /\.git/, /\.cache/]
//     } = options;

//     const writeStream = fs.createWriteStream(outputFile, { encoding: 'utf-8' });

//     function shouldExclude(filePath) {
//         // Check if file or any parent directory is hidden
//         if (excludeHidden && path.basename(filePath).startsWith('.')) {
//             return true;
//         }

//         // Check against exclude patterns
//         return excludePatterns.some(pattern => pattern.test(filePath));
//     }

//     function traverseDirectory(currentPath) {
//         try {
//             const files = fs.readdirSync(currentPath);

//             files.forEach(file => {
//                 const fullPath = path.join(currentPath, file);
                
//                 // Skip excluded paths
//                 if (shouldExclude(fullPath)) return;

//                 const stat = fs.statSync(fullPath);

//                 if (stat.isDirectory()) {
//                     // Recursively traverse subdirectories
//                     traverseDirectory(fullPath);
//                 } else {
//                     // Write file header
//                     const relativePath = path.relative(folderPath, fullPath);
//                     const fileExtension = path.extname(file);
                    
//                     writeStream.write('\n' + '='.repeat(50) + '\n');
//                     writeStream.write(`FILE: ${relativePath}\n`);
//                     writeStream.write('='.repeat(50) + '\n');

//                     try {
//                         // Read file contents
//                         let fileContents = fs.readFileSync(fullPath, 'utf-8');
                        
//                         // Remove comments based on file extension
//                         fileContents = removeComments(fileContents, fileExtension);
                        
//                         // Write processed contents
//                         writeStream.write(fileContents);
//                         writeStream.write('\n\n');
//                     } catch (error) {
//                         writeStream.write(`Error reading file ${relativePath}: ${error.message}\n\n`);
//                     }
//                 }
//             });
//         } catch (error) {
//             console.error(`Error traversing directory ${currentPath}: ${error.message}`);
//         }
//     }

//     // Start traversing from the root folder
//     traverseDirectory(folderPath);

//     // Close the write stream
//     writeStream.end();

//     console.log(`Contents written to ${outputFile}`);
// }

// // Example usage
// const folderPath = process.argv[2] || './';
// const outputFile = process.argv[3] || 'output.txt';
// readFolderContents(folderPath, outputFile, {
//     excludePatterns: [
//         /node_modules/,
//         /\.git/,
//         /\.cache/,
//         /dist/,
//         /build/
//     ]
// });

const fs = require('fs');
const path = require('path');
const readline = require('readline');

class CommentRemover {
    constructor() {
        // Comprehensive language-specific comment removal rules
        this.commentStyles = {
            '.js': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.ts': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.jsx': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.tsx': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.java': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.c': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.cpp': [
                { type: 'multiline', start: '/*', end: '*/' },
                { type: 'single', marker: '//' }
            ],
            '.py': [
                { type: 'single', marker: '#' },
                { type: 'multiline', start: '"""', end: '"""' },
                { type: 'multiline', start: "'''", end: "'''" }
            ],
            '.rb': [
                { type: 'single', marker: '#' }
            ],
            '.sql': [
                { type: 'single', marker: '--' },
                { type: 'multiline', start: '/*', end: '*/' }
            ],
            '.yml': [
                { type: 'single', marker: '#' }
            ],
            '.yaml': [
                { type: 'single', marker: '#' }
            ],
            '.dockerfile': [
                { type: 'single', marker: '#' }
            ]
        };
    }

    async removeComments(inputStream, fileExtension) {
        const rules = this.commentStyles[fileExtension] || [];
        const processedLines = [];

        const rl = readline.createInterface({
            input: inputStream,
            crlfDelay: Infinity
        });

        let inMultilineComment = false;

        for await (const line of rl) {
            let processedLine = line;

            // Handle multiline comments first
            const multilineRules = rules.filter(r => r.type === 'multiline');
            multilineRules.forEach(rule => {
                if (inMultilineComment) {
                    if (processedLine.includes(rule.end)) {
                        processedLine = processedLine.split(rule.end)[1];
                        inMultilineComment = false;
                    } else {
                        processedLine = '';
                    }
                }

                if (!inMultilineComment && processedLine.includes(rule.start)) {
                    const parts = processedLine.split(rule.start);
                    processedLine = parts[0];
                    
                    if (!processedLine.includes(rule.end)) {
                        inMultilineComment = true;
                    }
                }
            });

            // Handle single-line comments
            const singleLineRules = rules.filter(r => r.type === 'single');
            singleLineRules.forEach(rule => {
                const commentIndex = processedLine.indexOf(rule.marker);
                if (commentIndex !== -1) {
                    processedLine = processedLine.substring(0, commentIndex);
                }
            });

            // Trim and add non-empty lines
            processedLine = processedLine.trim();
            if (processedLine) {
                processedLines.push(processedLine);
            }
        }

        return processedLines;
    }
}

class FileProcessor {
    constructor(rootPath, customExcludes = []) {
        this.commentRemover = new CommentRemover();
        this.rootPath = path.resolve(rootPath);
        
        // Default exclusions
        this.defaultExcludes = [
            'node_modules',
            '.git',
            '.github',
            '.idea',
            '.vscode',
            'dist',
            'build',
            'coverage',
            'logs',
            '.log',
            '.tmp',
            'tests'
        ];

        // Combine default and custom excludes
        this.excludePaths = [
            ...this.defaultExcludes,
            ...customExcludes
        ];
    }

    shouldExclude(filePath) {
        const relativePath = path.relative(this.rootPath, filePath);
        
        // Check against exclude paths
        return this.excludePaths.some(exclude => 
            relativePath.includes(exclude)
        );
    }

    async processFile(inputPath, outputStream) {
        if (this.shouldExclude(inputPath)) return;

        const fileExtension = path.extname(inputPath);
        const relativePath = path.relative(this.rootPath, inputPath);
        
        try {
            const inputStream = fs.createReadStream(inputPath);
            
            // Write file header with relative path
            outputStream.write('\n' + '='.repeat(50) + '\n');
            outputStream.write(`FILE: ${relativePath}\n`);
            outputStream.write('='.repeat(50) + '\n');

            // Remove comments
            const processedLines = await this.commentRemover.removeComments(inputStream, fileExtension);
            
            // Write processed lines
            processedLines.forEach(line => {
                outputStream.write(line + '\n');
            });

            inputStream.close();
        } catch (error) {
            console.error(`Error processing ${relativePath}: ${error.message}`);
        }
    }

    async traverseDirectory(dirPath, outputStream) {
        if (this.shouldExclude(dirPath)) return;

        try {
            const entries = await fs.promises.readdir(dirPath, { withFileTypes: true });

            for (const entry of entries) {
                const fullPath = path.join(dirPath, entry.name);

                if (entry.isDirectory()) {
                    await this.traverseDirectory(fullPath, outputStream);
                } else {
                    await this.processFile(fullPath, outputStream);
                }
            }
        } catch (error) {
            console.error(`Error traversing directory ${dirPath}: ${error.message}`);
        }
    }
}

async function main() {
    if (process.argv.length < 4) {
        console.error('Usage: node script.js /path/to/project output.txt ["custom", "excludes"]');
        process.exit(1);
    }

    const folderPath = path.resolve(process.argv[2]);
    const outputFile = path.resolve(process.argv[3]);
    
    // Parse custom excludes
    let customExcludes = [];
    if (process.argv[4]) {
        try {
            customExcludes = JSON.parse(process.argv[4]);
        } catch (error) {
            console.error('Invalid exclude paths. Must be a valid JSON array.');
            process.exit(1);
        }
    }

    // Create write stream with append mode
    const outputStream = fs.createWriteStream(outputFile, { flags: 'w' });

    const processor = new FileProcessor(folderPath, customExcludes);
    
    try {
        await processor.traverseDirectory(folderPath, outputStream);
        
        // Close the output stream
        outputStream.end();
        
        console.log(`Contents written to ${outputFile}`);
    } catch (error) {
        console.error('Error processing files:', error);
    }
}

main().catch(console.error);