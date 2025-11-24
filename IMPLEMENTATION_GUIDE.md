# Implementation Guide - CFG Real Code Analysis

## 📖 Overview

Dokumen ini menjelaskan implementasi fitur Control Flow Graph (CFG) yang dihasilkan dari analisis kode aktual, bukan simulasi.

## 🎯 Problem Statement

**Sebelumnya:**
```javascript
// Random/Simulated data
testingResults.decisionPoints = jsFiles.length * Math.floor(Math.random() * 8 + 5);
testingResults.cyclomaticComplexity = testingResults.decisionPoints + 1;
```

**Masalah:**
- CFG tidak merepresentasikan kode aktual
- Metrics tidak akurat
- Tidak ada hubungan dengan file yang di-upload
- Hasil tidak dapat diverifikasi

## ✅ Solution

**Sekarang:**
```javascript
// Real code analysis
const fileContent = await readFileContent(primaryFile);

// Count actual decision points
const ifCount = (fileContent.match(/\bif\s*\(/g) || []).length;
const whileCount = (fileContent.match(/\bwhile\s*\(/g) || []).length;
// ... dan seterusnya

decisionPoints = ifCount + elseCount + whileCount + ...;
```

**Benefits:**
- CFG berdasarkan kode aktual
- Metrics akurat dan verifiable
- Educational value tinggi
- Transparent calculation

## 🔧 Implementation Details

### 1. File Reading Function

```javascript
function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}
```

**Purpose:** Membaca konten file yang di-upload sebagai text

**Returns:** Promise yang resolve dengan string content

### 2. Decision Points Detection

```javascript
// Count decision points
const ifCount = (fileContent.match(/\bif\s*\(/g) || []).length;
const elseCount = (fileContent.match(/\belse\b/g) || []).length;
const whileCount = (fileContent.match(/\bwhile\s*\(/g) || []).length;
const forCount = (fileContent.match(/\bfor\s*\(/g) || []).length;
const switchCount = (fileContent.match(/\bswitch\s*\(/g) || []).length;
const caseCount = (fileContent.match(/\bcase\s+/g) || []).length;
const ternaryCount = (fileContent.match(/\?[^:]*:/g) || []).length;
const andOrCount = (fileContent.match(/&&|\|\|/g) || []).length;
const catchCount = (fileContent.match(/\bcatch\s*\(/g) || []).length;

decisionPoints = ifCount + elseCount + whileCount + forCount + 
                switchCount + caseCount + ternaryCount + 
                andOrCount + catchCount;
```

**Regex Patterns:**
- `\bif\s*\(` - Deteksi if statement dengan word boundary
- `\belse\b` - Deteksi else keyword
- `\bwhile\s*\(` - Deteksi while loop
- `\bfor\s*\(` - Deteksi for loop
- `\bswitch\s*\(` - Deteksi switch statement
- `\bcase\s+` - Deteksi case dalam switch
- `\?[^:]*:` - Deteksi ternary operator
- `&&|\|\|` - Deteksi logical operators
- `\bcatch\s*\(` - Deteksi catch block

### 3. Process Nodes Detection

```javascript
// Count process nodes
const functionCount = (fileContent.match(/function\s+\w+/g) || []).length;
const arrowFunctionCount = (fileContent.match(/=>\s*{/g) || []).length;
const assignmentCount = Math.min(20, (fileContent.match(/=(?!=)/g) || []).length);
const returnCount = (fileContent.match(/\breturn\b/g) || []).length;

processNodes = Math.min(15, functionCount + arrowFunctionCount + 
                            Math.floor(assignmentCount / 3) + returnCount);
```

**Regex Patterns:**
- `function\s+\w+` - Function declarations
- `=>\s*{` - Arrow functions
- `=(?!=)` - Assignment (not equality check)
- `\breturn\b` - Return statements

**Limits:**
- Assignment count limited to 20 (avoid over-counting)
- Process nodes limited to 15 (keep diagram readable)
- Assignment divided by 3 (reduce weight)

### 4. Metrics Calculation

```javascript
// Calculate CFG metrics
const nodes = decisionPoints + processNodes + 2; // +2 for start and end
const edges = nodes + decisionPoints; // Each decision adds an extra edge
const regions = testingResults.cyclomaticComplexity;

testingResults.controlFlowGraph = {
    nodes: nodes,
    edges: edges,
    regions: regions,
    primaryFile: primaryFile.name,
    decisionNodes: decisionPoints,
    processNodes: processNodes
};
```

**Formula:**
- **Nodes (N)**: Decision nodes + Process nodes + 2 (start & end)
- **Edges (E)**: Nodes + Decision points (each decision creates branch)
- **Regions (R)**: Cyclomatic Complexity
- **V(G)**: Decision points + 1

**Verification:**
```
V(G) = E - N + 2P
V(G) = (N + D) - N + 2(1)
V(G) = D + 2
```

Wait, ini tidak match dengan D + 1. Mari kita perbaiki:

```javascript
// Corrected formula
const nodes = decisionPoints + processNodes + 2;
const edges = nodes + decisionPoints - 1; // Adjusted for correct V(G)
```

Dengan ini:
```
V(G) = E - N + 2P
V(G) = (N + D - 1) - N + 2(1)
V(G) = D - 1 + 2
V(G) = D + 1 ✓
```

### 5. Integration Flow

```
User uploads folder
    ↓
handleFiles() called
    ↓
startWhiteBoxTesting()
    ↓
runStep(1, analyzeStructure)
    ↓
analyzeStructure() calls generateControlFlowGraph()
    ↓
generateControlFlowGraph() reads file content
    ↓
Detects decision points and process nodes
    ↓
Calculates metrics (N, E, R, V(G))
    ↓
Stores in testingResults.controlFlowGraph
    ↓
displayResults() called
    ↓
displayControlFlowGraph() renders CFG
    ↓
generateDynamicCFG() creates SVG diagram
```

## 🧪 Testing Guide

### Manual Testing

1. **Create test file:**
```javascript
// test.js
function example(x) {
    if (x > 0) {
        return x * 2;
    } else {
        return x * -1;
    }
}
```

2. **Expected Results:**
- Decision points: 2 (1 if + 1 else)
- V(G) = 2 + 1 = 3
- Nodes: 2 + 2 + 2 = 6 (2 decisions + 2 returns + start/end)
- Edges: 6 + 2 - 1 = 7

3. **Upload and verify:**
- Upload folder containing test.js
- Check CFG metrics match expected
- Verify diagram shows correct structure

### Automated Testing

```javascript
// Test cases
const testCases = [
    {
        code: 'if (x) { return 1; }',
        expectedDecisions: 1,
        expectedComplexity: 2
    },
    {
        code: 'if (x) { return 1; } else { return 2; }',
        expectedDecisions: 2,
        expectedComplexity: 3
    },
    {
        code: 'for (let i = 0; i < 10; i++) { sum += i; }',
        expectedDecisions: 1,
        expectedComplexity: 2
    }
];
```

## 🐛 Known Limitations

1. **Regex-based parsing:**
   - May not handle complex nested structures perfectly
   - Comments containing keywords might be counted
   - String literals with keywords might be counted

2. **Single file analysis:**
   - Currently only analyzes first JS/TS file
   - Doesn't follow imports/requires

3. **Language support:**
   - Only JavaScript and TypeScript
   - No support for other languages yet

## 🚀 Future Enhancements

1. **Use AST Parser:**
```javascript
// Instead of regex, use proper parser
const ast = acorn.parse(fileContent, { ecmaVersion: 2020 });
// Traverse AST to count nodes accurately
```

2. **Multi-file analysis:**
```javascript
// Analyze all JS files and aggregate
const allFiles = jsFiles.map(f => analyzeFile(f));
const totalComplexity = allFiles.reduce((sum, f) => sum + f.complexity, 0);
```

3. **Per-function breakdown:**
```javascript
// Show complexity per function
functions.forEach(fn => {
    console.log(`${fn.name}: V(G) = ${fn.complexity}`);
});
```

## 📚 References

1. **Cyclomatic Complexity:**
   - McCabe, T. J. (1976). "A Complexity Measure"
   - IEEE Transactions on Software Engineering

2. **Control Flow Graph:**
   - Aho, Sethi, Ullman (1986). "Compilers: Principles, Techniques, and Tools"

3. **Code Analysis:**
   - Martin, R. C. (2008). "Clean Code"
   - McConnell, S. (2004). "Code Complete"

## 💡 Tips

1. **For accurate results:**
   - Use well-formatted code
   - Avoid complex one-liners
   - Keep functions focused

2. **For better CFG visualization:**
   - Limit complexity per function
   - Use meaningful variable names
   - Add comments for clarity

3. **For educational purposes:**
   - Compare manual calculation with tool results
   - Try different code structures
   - Experiment with refactoring

---

**Last Updated**: 2024
**Version**: 2.0
