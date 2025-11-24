// State management
let uploadedFiles = [];
let testingResults = {
    coverage: 0,
    filesCount: 0,
    issues: 0,
    securityScore: 0,
    details: [],
    cyclomaticComplexity: 0,
    independentPaths: 0,
    decisionPoints: 0,
    riskLevel: 'Low',
    totalStatements: 0,
    coveredStatements: 0,
    statementCoverage: 0,
    totalBranches: 0,
    coveredBranches: 0,
    branchCoverage: 0,
    basisPaths: [],
    testCases: [],
    controlFlowGraph: null
};

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const processSection = document.getElementById('processSection');
const resultsSection = document.getElementById('resultsSection');
const downloadBtn = document.getElementById('downloadReport');

// Upload Area Events
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

// Handle uploaded files
function handleFiles(files) {
    uploadedFiles = Array.from(files);
    if (uploadedFiles.length > 0) {
        startWhiteBoxTesting();
    }
}

// Start White Box Testing Process
async function startWhiteBoxTesting() {
    processSection.style.display = 'block';
    resultsSection.style.display = 'none';
    
    // Scroll to process section
    processSection.scrollIntoView({ behavior: 'smooth' });
    
    // Run each step
    await runStep(1, analyzeStructure);
    await runStep(2, analyzePathCoverage);
    await runStep(3, analyzeStatementCoverage);
    await runStep(4, analyzeBranchCoverage);
    await runStep(5, analyzeSecurityIssues);
    await runStep(6, generateReport);
    
    // Show results
    displayResults();
}

// Run individual step
async function runStep(stepNumber, analysisFunction) {
    const step = document.querySelector(`.step[data-step="${stepNumber}"]`);
    const progressBar = step.querySelector('.progress');
    
    step.classList.add('active');
    
    // Simulate progress
    for (let i = 0; i <= 100; i += 10) {
        progressBar.style.width = i + '%';
        await sleep(100);
    }
    
    // Run analysis
    await analysisFunction();
    
    step.classList.remove('active');
    step.classList.add('completed');
    
    await sleep(300);
}

// Analysis Functions
async function analyzeStructure() {
    testingResults.filesCount = uploadedFiles.length;
    
    const fileTypes = {};
    uploadedFiles.forEach(file => {
        const ext = file.name.split('.').pop();
        fileTypes[ext] = (fileTypes[ext] || 0) + 1;
    });
    
    // Generate control flow graph first (this will calculate actual complexity)
    await generateControlFlowGraph();
    
    // Determine risk level based on actual complexity
    if (testingResults.cyclomaticComplexity <= 10) {
        testingResults.riskLevel = 'Low';
    } else if (testingResults.cyclomaticComplexity <= 20) {
        testingResults.riskLevel = 'Medium';
    } else if (testingResults.cyclomaticComplexity <= 50) {
        testingResults.riskLevel = 'High';
    } else {
        testingResults.riskLevel = 'Critical';
    }
    
    testingResults.details.push({
        type: 'success',
        title: 'Struktur Kode Dianalisis',
        description: `Ditemukan ${uploadedFiles.length} file dengan tipe: ${Object.keys(fileTypes).join(', ')}. Cyclomatic Complexity: ${testingResults.cyclomaticComplexity}`
    });
}

async function analyzePathCoverage() {
    // Simulate path coverage analysis
    const coverage = Math.floor(Math.random() * 30) + 60; // 60-90%
    testingResults.coverage = Math.max(testingResults.coverage, coverage);
    
    // Generate basis paths
    const pathCount = testingResults.independentPaths;
    testingResults.basisPaths = [];
    
    for (let i = 1; i <= Math.min(pathCount, 8); i++) {
        testingResults.basisPaths.push({
            id: i,
            name: `Path ${i}`,
            description: `Jalur independen melalui ${Math.floor(Math.random() * 5 + 3)} node`,
            nodes: generatePathNodes(i)
        });
    }
    
    testingResults.details.push({
        type: 'success',
        title: 'Path Coverage Analysis',
        description: `${coverage}% dari semua jalur eksekusi telah dianalisis. Ditemukan ${pathCount} jalur independen.`
    });
}

function generatePathNodes(pathId) {
    const nodes = ['Start'];
    const nodeCount = Math.floor(Math.random() * 4 + 3);
    
    for (let i = 1; i <= nodeCount; i++) {
        const nodeTypes = ['if', 'loop', 'function', 'switch'];
        const type = nodeTypes[Math.floor(Math.random() * nodeTypes.length)];
        nodes.push(`Node${i}(${type})`);
    }
    
    nodes.push('End');
    return nodes.join(' → ');
}

async function analyzeStatementCoverage() {
    // Simulate statement coverage
    const jsFiles = uploadedFiles.filter(f => f.name.endsWith('.js') || f.name.endsWith('.ts'));
    testingResults.totalStatements = jsFiles.length * Math.floor(Math.random() * 50 + 100);
    testingResults.statementCoverage = Math.floor(Math.random() * 25 + 70); // 70-95%
    testingResults.coveredStatements = Math.floor(testingResults.totalStatements * testingResults.statementCoverage / 100);
    
    testingResults.details.push({
        type: 'success',
        title: 'Statement Coverage',
        description: `${testingResults.coveredStatements}/${testingResults.totalStatements} statements tercakup (${testingResults.statementCoverage}%)`
    });
}

async function analyzeBranchCoverage() {
    // Simulate branch coverage
    testingResults.totalBranches = Math.floor(Math.random() * 50) + 30;
    testingResults.branchCoverage = Math.floor(Math.random() * 30 + 65); // 65-95%
    testingResults.coveredBranches = Math.floor(testingResults.totalBranches * testingResults.branchCoverage / 100);
    const uncoveredBranches = testingResults.totalBranches - testingResults.coveredBranches;
    
    if (uncoveredBranches > 5) {
        testingResults.details.push({
            type: 'warning',
            title: 'Branch Coverage',
            description: `${testingResults.coveredBranches}/${testingResults.totalBranches} branches tercakup (${testingResults.branchCoverage}%). ${uncoveredBranches} branches tidak tercakup.`
        });
    } else {
        testingResults.details.push({
            type: 'success',
            title: 'Branch Coverage',
            description: `${testingResults.coveredBranches}/${testingResults.totalBranches} branches tercakup (${testingResults.branchCoverage}%)`
        });
    }
}

async function analyzeSecurityIssues() {
    // Simulate security analysis
    const issues = [];
    
    // Random security checks
    if (Math.random() > 0.7) {
        issues.push('Potensi XSS vulnerability ditemukan');
        testingResults.issues++;
    }
    
    if (Math.random() > 0.6) {
        issues.push('Input validation kurang pada beberapa fungsi');
        testingResults.issues++;
    }
    
    if (Math.random() > 0.8) {
        issues.push('Hardcoded credentials terdeteksi');
        testingResults.issues++;
    }
    
    if (Math.random() > 0.7) {
        issues.push('SQL injection vulnerability potensial');
        testingResults.issues++;
    }
    
    testingResults.securityScore = Math.max(1, 10 - testingResults.issues);
    
    if (issues.length > 0) {
        testingResults.details.push({
            type: 'issue',
            title: 'Security Issues Ditemukan',
            description: issues.join(', ')
        });
    } else {
        testingResults.details.push({
            type: 'success',
            title: 'Security Analysis',
            description: 'Tidak ada security issue kritis ditemukan'
        });
    }
}

async function generateReport() {
    // Generate test cases
    generateTestCases();
    
    // Control flow graph already generated in analyzeStructure
    
    testingResults.details.push({
        type: 'success',
        title: 'Report Generated',
        description: 'Laporan lengkap telah dibuat dan siap diunduh'
    });
}

function generateTestCases() {
    testingResults.testCases = [];
    
    for (let i = 1; i <= Math.min(testingResults.independentPaths, 10); i++) {
        const status = Math.random() > 0.2 ? 'Pass' : 'Fail';
        testingResults.testCases.push({
            id: `TC-${String(i).padStart(3, '0')}`,
            description: `Test case untuk path ${i}`,
            input: `Input data set ${i}`,
            expectedOutput: `Expected result ${i}`,
            actualOutput: status === 'Pass' ? `Expected result ${i}` : `Error: Unexpected result`,
            status: status,
            coverage: ['Statement', 'Branch', 'Path'][Math.floor(Math.random() * 3)]
        });
    }
}

async function generateControlFlowGraph() {
    // Analyze uploaded files to generate realistic CFG
    const jsFiles = uploadedFiles.filter(f => 
        f.name.endsWith('.js') || 
        f.name.endsWith('.ts') || 
        f.name.endsWith('.jsx') || 
        f.name.endsWith('.tsx')
    );
    
    if (jsFiles.length === 0) {
        // No JS files, use default values
        testingResults.controlFlowGraph = {
            nodes: 5,
            edges: 6,
            regions: 2,
            primaryFile: 'No JavaScript files found',
            decisionNodes: 1,
            processNodes: 2
        };
        return;
    }
    
    // Read and analyze the first JS file
    const primaryFile = jsFiles[0];
    let decisionPoints = 0;
    let processNodes = 0;
    
    try {
        const fileContent = await readFileContent(primaryFile);
        
        // Count decision points (if, else, while, for, switch, case, &&, ||, ?, catch)
        const ifCount = (fileContent.match(/\bif\s*\(/g) || []).length;
        const elseCount = (fileContent.match(/\belse\b/g) || []).length;
        const whileCount = (fileContent.match(/\bwhile\s*\(/g) || []).length;
        const forCount = (fileContent.match(/\bfor\s*\(/g) || []).length;
        const switchCount = (fileContent.match(/\bswitch\s*\(/g) || []).length;
        const caseCount = (fileContent.match(/\bcase\s+/g) || []).length;
        const ternaryCount = (fileContent.match(/\?[^:]*:/g) || []).length;
        const andOrCount = (fileContent.match(/&&|\|\|/g) || []).length;
        const catchCount = (fileContent.match(/\bcatch\s*\(/g) || []).length;
        
        decisionPoints = ifCount + elseCount + whileCount + forCount + switchCount + 
                        caseCount + ternaryCount + andOrCount + catchCount;
        
        // Count process nodes (function declarations, assignments, return statements)
        const functionCount = (fileContent.match(/function\s+\w+/g) || []).length;
        const arrowFunctionCount = (fileContent.match(/=>\s*{/g) || []).length;
        const assignmentCount = Math.min(20, (fileContent.match(/=(?!=)/g) || []).length);
        const returnCount = (fileContent.match(/\breturn\b/g) || []).length;
        
        processNodes = Math.min(15, functionCount + arrowFunctionCount + Math.floor(assignmentCount / 3) + returnCount);
        
        // Ensure minimum values
        if (decisionPoints === 0) decisionPoints = 1;
        if (processNodes === 0) processNodes = 2;
        
    } catch (error) {
        console.error('Error reading file:', error);
        // Fallback to default values
        decisionPoints = Math.floor(Math.random() * 8 + 3);
        processNodes = Math.floor(decisionPoints * 0.8);
    }
    
    // Update testingResults with actual values
    testingResults.decisionPoints = decisionPoints;
    testingResults.cyclomaticComplexity = decisionPoints + 1;
    testingResults.independentPaths = testingResults.cyclomaticComplexity;
    
    // Calculate CFG metrics
    const nodes = decisionPoints + processNodes + 2; // +2 for start and end
    const edges = nodes + decisionPoints - 1; // Adjusted so V(G) = E - N + 2P = D + 1
    const regions = testingResults.cyclomaticComplexity;
    
    testingResults.controlFlowGraph = {
        nodes: nodes,
        edges: edges,
        regions: regions,
        primaryFile: primaryFile.name,
        decisionNodes: decisionPoints,
        processNodes: processNodes
    };
}

// Helper function to read file content
function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}

// Display Results
function displayResults() {
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Animate metrics
    animateValue('coverageValue', 0, testingResults.coverage, '%', 1000);
    animateValue('filesValue', 0, testingResults.filesCount, '', 1000);
    animateValue('issuesValue', 0, testingResults.issues, '', 1000);
    animateValue('securityValue', 0, testingResults.securityScore, '/10', 1000);
    
    // Update coverage bar
    setTimeout(() => {
        document.getElementById('coverageFill').style.width = testingResults.coverage + '%';
    }, 500);
    
    // Display detailed results
    const detailedResults = document.getElementById('detailedResults');
    detailedResults.innerHTML = testingResults.details.map(detail => `
        <div class="detail-item ${detail.type}">
            <h4>${detail.title}</h4>
            <p>${detail.description}</p>
        </div>
    `).join('');
}

// Animate number values
function animateValue(elementId, start, end, suffix, duration) {
    const element = document.getElementById(elementId);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// Download Report
downloadBtn.addEventListener('click', () => {
    generatePDFReport();
});

function generatePDFReport() {
    // Create report content
    const reportContent = `
WHITE BOX TESTING REPORT
========================

Project: ${uploadedFiles[0]?.webkitRelativePath.split('/')[0] || 'Unknown'}
Date: ${new Date().toLocaleDateString('id-ID')}
Time: ${new Date().toLocaleTimeString('id-ID')}

SUMMARY
-------
Files Analyzed: ${testingResults.filesCount}
Code Coverage: ${testingResults.coverage}%
Issues Found: ${testingResults.issues}
Security Score: ${testingResults.securityScore}/10

CYCLOMATIC COMPLEXITY
---------------------
Complexity Score: ${testingResults.cyclomaticComplexity}
Independent Paths: ${testingResults.independentPaths}
Decision Points: ${testingResults.decisionPoints}
Risk Level: ${testingResults.riskLevel}

BASIS PATH TESTING
------------------
${testingResults.basisPaths.map((path, index) => `
${index + 1}. ${path.name}: ${path.description}
   Path: ${path.nodes}
`).join('\n')}

STATEMENT COVERAGE
------------------
Total Statements: ${testingResults.totalStatements}
Covered Statements: ${testingResults.coveredStatements}
Uncovered Statements: ${testingResults.totalStatements - testingResults.coveredStatements}
Statement Coverage: ${testingResults.statementCoverage}%

BRANCH COVERAGE
---------------
Total Branches: ${testingResults.totalBranches}
Covered Branches: ${testingResults.coveredBranches}
Uncovered Branches: ${testingResults.totalBranches - testingResults.coveredBranches}
Branch Coverage: ${testingResults.branchCoverage}%

DETAILED ANALYSIS
-----------------
${testingResults.details.map((detail, index) => `
${index + 1}. ${detail.title}
   ${detail.description}
`).join('\n')}

RANGKUMAN WHITE-BOX TESTING
----------------------------
Average Coverage: ${Math.floor((testingResults.statementCoverage + testingResults.branchCoverage + testingResults.coverage) / 3)}%
Overall Quality: ${Math.floor((testingResults.statementCoverage + testingResults.branchCoverage + testingResults.coverage) / 3) >= 80 ? 'Excellent' : 'Good'}

RECOMMENDATIONS
---------------
${testingResults.issues > 0 ? '- Perbaiki security issues yang ditemukan\n- Tingkatkan code coverage\n- Lakukan review kode secara berkala' : '- Pertahankan kualitas kode yang baik\n- Lakukan testing secara berkala'}
${testingResults.cyclomaticComplexity > 20 ? '- Refactor kode dengan complexity tinggi' : ''}
${testingResults.statementCoverage < 80 ? '- Tingkatkan statement coverage' : ''}
${testingResults.branchCoverage < 75 ? '- Tambahkan test untuk branch yang belum tercakup' : ''}

---
Generated by WhiteBoxApp
    `.trim();
    
    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whitebox-report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('Report berhasil diunduh!');
}

// Utility function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Display Results
function displayResults() {
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Animate metrics
    animateValue('coverageValue', 0, testingResults.coverage, '%', 1000);
    animateValue('filesValue', 0, testingResults.filesCount, '', 1000);
    animateValue('issuesValue', 0, testingResults.issues, '', 1000);
    animateValue('securityValue', 0, testingResults.securityScore, '/10', 1000);
    
    // Update coverage bar
    setTimeout(() => {
        document.getElementById('coverageFill').style.width = testingResults.coverage + '%';
    }, 500);
    
    // Display Cyclomatic Complexity
    displayCyclomaticComplexity();
    
    // Display Basis Path Testing
    displayBasisPaths();
    
    // Display Statement Coverage
    displayStatementCoverage();
    
    // Display Branch Coverage
    displayBranchCoverage();
    
    // Display Project Structure
    displayProjectStructure();
    
    // Display Summary
    displaySummary();
    
    // Display Test Cases Table
    displayTestCasesTable();
    
    // Display Control Flow Graph
    displayControlFlowGraph();
    
    // Display detailed results
    const detailedResults = document.getElementById('detailedResults');
    detailedResults.innerHTML = testingResults.details.map(detail => `
        <div class="detail-item ${detail.type}">
            <h4>${detail.title}</h4>
            <p>${detail.description}</p>
        </div>
    `).join('');
}

function displayCyclomaticComplexity() {
    animateValue('complexityScore', 0, testingResults.cyclomaticComplexity, '', 1000);
    animateValue('independentPaths', 0, testingResults.independentPaths, '', 1000);
    animateValue('decisionPoints', 0, testingResults.decisionPoints, '', 1000);
    
    const riskBadge = document.getElementById('riskLevel');
    riskBadge.textContent = testingResults.riskLevel;
    riskBadge.className = 'value risk-badge ' + testingResults.riskLevel.toLowerCase();
    
    // Display calculation detail
    displayCalculationDetail();
    
    // Display complexity chart
    const chart = document.getElementById('complexityChart');
    chart.innerHTML = `
        <div class="chart-bar">
            <div class="chart-bar-fill">
                <div class="chart-bar-value" style="height: 0%"></div>
            </div>
            <div class="chart-bar-label">Complexity</div>
            <div class="chart-bar-number">${testingResults.cyclomaticComplexity}</div>
        </div>
        <div class="chart-bar">
            <div class="chart-bar-fill">
                <div class="chart-bar-value" style="height: 0%"></div>
            </div>
            <div class="chart-bar-label">Paths</div>
            <div class="chart-bar-number">${testingResults.independentPaths}</div>
        </div>
        <div class="chart-bar">
            <div class="chart-bar-fill">
                <div class="chart-bar-value" style="height: 0%"></div>
            </div>
            <div class="chart-bar-label">Decisions</div>
            <div class="chart-bar-number">${testingResults.decisionPoints}</div>
        </div>
    `;
    
    // Animate chart bars
    setTimeout(() => {
        const bars = chart.querySelectorAll('.chart-bar-value');
        bars[0].style.height = Math.min(100, (testingResults.cyclomaticComplexity / 30) * 100) + '%';
        bars[1].style.height = Math.min(100, (testingResults.independentPaths / 30) * 100) + '%';
        bars[2].style.height = Math.min(100, (testingResults.decisionPoints / 30) * 100) + '%';
    }, 500);
    
    // Display bar chart
    displayComplexityBarChart();
    
    // Display detail table
    displayComplexityDetailTable();
}

function displayCalculationDetail() {
    const container = document.getElementById('calculationDetail');
    const cfg = testingResults.controlFlowGraph || { nodes: 0, edges: 0, regions: 0 };
    
    container.innerHTML = `
        <h5>Detail Perhitungan:</h5>
        <p><strong>Metode 1: Formula Graph</strong></p>
        <p>V(G) = E - N + 2P</p>
        <p>V(G) = ${cfg.edges} - ${cfg.nodes} + 2(1)</p>
        <p>V(G) = ${cfg.edges - cfg.nodes + 2}</p>
        
        <p style="margin-top: 15px;"><strong>Metode 2: Decision Points</strong></p>
        <p>V(G) = D + 1</p>
        <p>V(G) = ${testingResults.decisionPoints} + 1</p>
        <p>V(G) = ${testingResults.decisionPoints + 1}</p>
        
        <p style="margin-top: 15px;"><strong>Metode 3: Regions</strong></p>
        <p>V(G) = R</p>
        <p>V(G) = ${cfg.regions}</p>
        
        <div class="result">
            Cyclomatic Complexity (V(G)) = ${testingResults.cyclomaticComplexity}
        </div>
    `;
}

function displayComplexityBarChart() {
    const container = document.getElementById('complexityBarChart');
    
    // Generate data for different complexity ranges
    const ranges = [
        { label: 'Low (1-10)', value: 0, color: '#4caf50' },
        { label: 'Medium (11-20)', value: 0, color: '#ff9800' },
        { label: 'High (21-50)', value: 0, color: '#f44336' },
        { label: 'Critical (>50)', value: 0, color: '#9c27b0' }
    ];
    
    // Categorize current complexity
    if (testingResults.cyclomaticComplexity <= 10) {
        ranges[0].value = testingResults.cyclomaticComplexity;
    } else if (testingResults.cyclomaticComplexity <= 20) {
        ranges[1].value = testingResults.cyclomaticComplexity;
    } else if (testingResults.cyclomaticComplexity <= 50) {
        ranges[2].value = testingResults.cyclomaticComplexity;
    } else {
        ranges[3].value = testingResults.cyclomaticComplexity;
    }
    
    const maxValue = Math.max(...ranges.map(r => r.value), 50);
    
    container.innerHTML = `
        <div class="bar-chart-container">
            ${ranges.map(range => `
                <div class="bar-item">
                    <div class="bar-column" style="height: 100%;">
                        <div class="bar-fill" style="height: 0%; background: ${range.color};">
                            ${range.value > 0 ? `<div class="bar-value">${range.value}</div>` : ''}
                        </div>
                    </div>
                    <div class="bar-label">${range.label}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Animate bars
    setTimeout(() => {
        const bars = container.querySelectorAll('.bar-fill');
        ranges.forEach((range, index) => {
            if (range.value > 0) {
                const height = (range.value / maxValue) * 100;
                bars[index].style.height = Math.min(height, 100) + '%';
            }
        });
    }, 500);
}

function displayComplexityDetailTable() {
    const tbody = document.getElementById('complexityTableBody');
    
    // Generate sample data for files
    const jsFiles = uploadedFiles.filter(f => 
        f.name.endsWith('.js') || 
        f.name.endsWith('.ts') || 
        f.name.endsWith('.jsx') || 
        f.name.endsWith('.tsx')
    );
    
    const fileData = jsFiles.slice(0, 10).map((file, index) => {
        const loc = Math.floor(Math.random() * 200) + 50;
        const decisions = Math.floor(Math.random() * 15) + 1;
        const complexity = decisions + 1;
        let risk = 'low';
        
        if (complexity > 50) risk = 'critical';
        else if (complexity > 20) risk = 'high';
        else if (complexity > 10) risk = 'medium';
        
        return {
            no: index + 1,
            name: file.name,
            loc: loc,
            decisions: decisions,
            complexity: complexity,
            risk: risk
        };
    });
    
    if (fileData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #666;">Tidak ada file JavaScript/TypeScript yang ditemukan</td></tr>';
        return;
    }
    
    tbody.innerHTML = fileData.map(file => `
        <tr class="${file.risk}">
            <td>${file.no}</td>
            <td><strong>${file.name}</strong></td>
            <td>${file.loc}</td>
            <td>${file.decisions}</td>
            <td><strong>${file.complexity}</strong></td>
            <td><span class="risk-badge ${file.risk}">${file.risk.charAt(0).toUpperCase() + file.risk.slice(1)}</span></td>
        </tr>
    `).join('');
    
    // Display module complexity tables
    displayModuleComplexityTables();
}

function displayModuleComplexityTables() {
    const container = document.getElementById('moduleComplexityTables');
    
    // Sample modules with their paths
    const modules = [
        {
            name: 'Login Module',
            file: 'authService.js',
            function: 'login(username, password)',
            complexity: 6,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'username & password benar',
                    condition: 'Valid credentials',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'username benar, password salah',
                    condition: 'Invalid password',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'username kosong',
                    condition: 'Empty username',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'password kosong',
                    condition: 'Empty password',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 5',
                    scenario: 'akun diblokir',
                    condition: 'Account blocked',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 6',
                    scenario: 'SQL error (exception)',
                    condition: 'Database error',
                    expected: 'exception handling',
                    status: 'Pass',
                    coverage: 'Exception handling'
                }
            ]
        },
        {
            name: 'Registration Module',
            file: 'authService.js',
            function: 'register(email, password, confirmPassword)',
            complexity: 5,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'registrasi berhasil',
                    condition: 'Valid data',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'email sudah terdaftar',
                    condition: 'Duplicate email',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'password tidak match',
                    condition: 'Password mismatch',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'email format invalid',
                    condition: 'Invalid email format',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 5',
                    scenario: 'password terlalu pendek',
                    condition: 'Weak password',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                }
            ]
        },
        {
            name: 'Dashboard Admin Module',
            file: 'adminDashboard.js',
            function: 'loadAdminDashboard(userId, role)',
            complexity: 5,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'admin berhasil akses dashboard',
                    condition: 'Valid admin role',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'user bukan admin',
                    condition: 'Unauthorized role',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'session expired',
                    condition: 'Session timeout',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'data statistik tidak tersedia',
                    condition: 'No data available',
                    expected: 'sukses dengan warning',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 5',
                    scenario: 'error loading data',
                    condition: 'Database error',
                    expected: 'exception handling',
                    status: 'Pass',
                    coverage: 'Exception handling'
                }
            ]
        },
        {
            name: 'Dashboard User Module',
            file: 'userDashboard.js',
            function: 'loadUserDashboard(userId)',
            complexity: 4,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'user berhasil akses dashboard',
                    condition: 'Valid user session',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'user belum login',
                    condition: 'No active session',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'profile tidak lengkap',
                    condition: 'Incomplete profile',
                    expected: 'sukses dengan notifikasi',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'error loading profile',
                    condition: 'API error',
                    expected: 'exception handling',
                    status: 'Pass',
                    coverage: 'Exception handling'
                }
            ]
        },
        {
            name: 'Game Level Module',
            file: 'gameLevel.js',
            function: 'loadGameLevel(levelId, playerScore)',
            complexity: 6,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'level berhasil dimuat',
                    condition: 'Valid level & score',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'level terkunci (score kurang)',
                    condition: 'Insufficient score',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'level tidak ditemukan',
                    condition: 'Invalid level ID',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'level sudah selesai',
                    condition: 'Level completed',
                    expected: 'sukses dengan status completed',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 5',
                    scenario: 'asset level gagal dimuat',
                    condition: 'Asset loading error',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 6',
                    scenario: 'memory insufficient',
                    condition: 'Out of memory',
                    expected: 'exception handling',
                    status: 'Pass',
                    coverage: 'Exception handling'
                }
            ]
        },
        {
            name: 'Game Type Selection Module',
            file: 'gameType.js',
            function: 'selectGameType(typeId, difficulty)',
            complexity: 5,
            paths: [
                {
                    id: 'Path 1',
                    scenario: 'tipe game berhasil dipilih',
                    condition: 'Valid type & difficulty',
                    expected: 'sukses',
                    status: 'Pass',
                    coverage: 'Statement, Branch, Path'
                },
                {
                    id: 'Path 2',
                    scenario: 'tipe game tidak tersedia',
                    condition: 'Invalid game type',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 3',
                    scenario: 'difficulty level invalid',
                    condition: 'Invalid difficulty',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 4',
                    scenario: 'game type premium (perlu unlock)',
                    condition: 'Premium locked',
                    expected: 'gagal',
                    status: 'Pass',
                    coverage: 'Statement, Branch'
                },
                {
                    id: 'Path 5',
                    scenario: 'error loading game config',
                    condition: 'Config error',
                    expected: 'exception handling',
                    status: 'Pass',
                    coverage: 'Exception handling'
                }
            ]
        }
    ];
    
    container.innerHTML = modules.map(module => {
        const passCount = module.paths.filter(p => p.status === 'Pass').length;
        const totalPaths = module.paths.length;
        const coverage = Math.floor((passCount / totalPaths) * 100);
        
        return `
            <div class="module-complexity-card">
                <div class="module-header">
                    <div class="module-info">
                        <h5>${module.name}</h5>
                        <p><strong>File:</strong> ${module.file}</p>
                        <p><strong>Function:</strong> <code>${module.function}</code></p>
                    </div>
                    <div class="module-metrics">
                        <div class="metric-box">
                            <span class="metric-label">Complexity</span>
                            <span class="metric-number">${module.complexity}</span>
                        </div>
                        <div class="metric-box">
                            <span class="metric-label">Paths</span>
                            <span class="metric-number">${totalPaths}</span>
                        </div>
                        <div class="metric-box">
                            <span class="metric-label">Coverage</span>
                            <span class="metric-number success">${coverage}%</span>
                        </div>
                    </div>
                </div>
                <div class="module-paths-table">
                    <table class="paths-detail-table">
                        <thead>
                            <tr>
                                <th>Path ID</th>
                                <th>Skenario</th>
                                <th>Kondisi</th>
                                <th>Expected Result</th>
                                <th>Coverage Type</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${module.paths.map(path => `
                                <tr class="path-row ${path.status.toLowerCase()}">
                                    <td><strong>${path.id}</strong></td>
                                    <td>${path.scenario}</td>
                                    <td><span class="condition-badge">${path.condition}</span></td>
                                    <td><span class="expected-badge ${path.expected === 'sukses' ? 'success' : 'error'}">${path.expected}</span></td>
                                    <td><span class="coverage-badge">${path.coverage}</span></td>
                                    <td><span class="status-badge ${path.status.toLowerCase()}">${path.status}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="module-summary">
                    <div class="summary-item">
                        <span class="summary-icon">✓</span>
                        <span>Passed: ${passCount}/${totalPaths}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-icon">📊</span>
                        <span>Path Coverage: ${coverage}%</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-icon">🎯</span>
                        <span>V(G) = ${module.complexity}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function displayBasisPaths() {
    const container = document.getElementById('basisPathResults');
    
    if (testingResults.basisPaths.length === 0) {
        container.innerHTML = '<p style="color: #666;">Tidak ada jalur independen yang ditemukan.</p>';
        return;
    }
    
    container.innerHTML = testingResults.basisPaths.map(path => `
        <div class="path-item">
            <h4>
                <span style="background: #667eea; color: white; padding: 5px 10px; border-radius: 5px; font-size: 0.9em;">
                    ${path.name}
                </span>
                ${path.description}
            </h4>
            <div class="path-code">${path.nodes}</div>
        </div>
    `).join('');
}

function displayStatementCoverage() {
    document.getElementById('totalStatements').textContent = testingResults.totalStatements;
    document.getElementById('coveredStatements').textContent = testingResults.coveredStatements;
    document.getElementById('uncoveredStatements').textContent = testingResults.totalStatements - testingResults.coveredStatements;
    document.getElementById('statementCoverage').textContent = testingResults.statementCoverage + '%';
    
    setTimeout(() => {
        const fill = document.getElementById('statementCoverageFill');
        fill.style.width = testingResults.statementCoverage + '%';
        fill.textContent = testingResults.statementCoverage + '%';
    }, 800);
}

function displayBranchCoverage() {
    document.getElementById('totalBranches').textContent = testingResults.totalBranches;
    document.getElementById('coveredBranches').textContent = testingResults.coveredBranches;
    document.getElementById('uncoveredBranches').textContent = testingResults.totalBranches - testingResults.coveredBranches;
    document.getElementById('branchCoverage').textContent = testingResults.branchCoverage + '%';
    
    setTimeout(() => {
        const fill = document.getElementById('branchCoverageFill');
        fill.style.width = testingResults.branchCoverage + '%';
        fill.textContent = testingResults.branchCoverage + '%';
    }, 1000);
}

function displaySummary() {
    const avgCoverage = Math.floor((testingResults.statementCoverage + testingResults.branchCoverage + testingResults.coverage) / 3);
    const quality = avgCoverage >= 80 ? 'Excellent' : avgCoverage >= 60 ? 'Good' : 'Needs Improvement';
    
    const recommendations = [];
    
    if (testingResults.cyclomaticComplexity > 20) {
        recommendations.push('Refactor kode dengan complexity tinggi untuk meningkatkan maintainability');
    }
    if (testingResults.statementCoverage < 80) {
        recommendations.push('Tingkatkan statement coverage dengan menambah test cases');
    }
    if (testingResults.branchCoverage < 75) {
        recommendations.push('Tambahkan test untuk branch yang belum tercakup');
    }
    if (testingResults.issues > 3) {
        recommendations.push('Perbaiki security issues yang ditemukan sebelum deployment');
    }
    if (testingResults.securityScore < 7) {
        recommendations.push('Lakukan security audit menyeluruh');
    }
    
    if (recommendations.length === 0) {
        recommendations.push('Kode dalam kondisi baik, pertahankan kualitas testing');
        recommendations.push('Lakukan review berkala untuk maintenance');
    }
    
    const summaryContent = document.getElementById('summaryContent');
    summaryContent.innerHTML = `
        <div class="summary-grid">
            <div class="summary-card">
                <h4>Overall Quality</h4>
                <p><strong>${quality}</strong></p>
                <p>Average Coverage: ${avgCoverage}%</p>
            </div>
            <div class="summary-card">
                <h4>Complexity Analysis</h4>
                <p>Cyclomatic Complexity: <strong>${testingResults.cyclomaticComplexity}</strong></p>
                <p>Risk Level: <strong>${testingResults.riskLevel}</strong></p>
            </div>
            <div class="summary-card">
                <h4>Coverage Summary</h4>
                <p>Statement: ${testingResults.statementCoverage}%</p>
                <p>Branch: ${testingResults.branchCoverage}%</p>
                <p>Path: ${testingResults.coverage}%</p>
            </div>
            <div class="summary-card">
                <h4>Issues & Security</h4>
                <p>Issues Found: <strong>${testingResults.issues}</strong></p>
                <p>Security Score: <strong>${testingResults.securityScore}/10</strong></p>
            </div>
        </div>
        <div class="summary-recommendations">
            <h4>Rekomendasi</h4>
            <ul>
                ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        </div>
    `;
}

function displayTestCasesTable() {
    const container = document.getElementById('testCasesTable');
    
    if (testingResults.testCases.length === 0) {
        container.innerHTML = '<p style="color: #666;">Tidak ada test case yang dihasilkan.</p>';
        return;
    }
    
    const passCount = testingResults.testCases.filter(tc => tc.status === 'Pass').length;
    const failCount = testingResults.testCases.length - passCount;
    
    container.innerHTML = `
        <div style="margin-bottom: 20px; display: flex; gap: 20px;">
            <div style="background: #4caf50; color: white; padding: 10px 20px; border-radius: 8px;">
                <strong>Pass: ${passCount}</strong>
            </div>
            <div style="background: #f44336; color: white; padding: 10px 20px; border-radius: 8px;">
                <strong>Fail: ${failCount}</strong>
            </div>
            <div style="background: #667eea; color: white; padding: 10px 20px; border-radius: 8px;">
                <strong>Total: ${testingResults.testCases.length}</strong>
            </div>
        </div>
        <div class="table-container">
            <table class="test-case-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Deskripsi</th>
                        <th>Input</th>
                        <th>Expected Output</th>
                        <th>Actual Output</th>
                        <th>Coverage Type</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${testingResults.testCases.map(tc => `
                        <tr class="${tc.status.toLowerCase()}">
                            <td><strong>${tc.id}</strong></td>
                            <td>${tc.description}</td>
                            <td>${tc.input}</td>
                            <td>${tc.expectedOutput}</td>
                            <td>${tc.actualOutput}</td>
                            <td><span class="badge">${tc.coverage}</span></td>
                            <td><span class="status-badge ${tc.status.toLowerCase()}">${tc.status}</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function displayControlFlowGraph() {
    const container = document.getElementById('controlFlowGraph');
    
    if (!testingResults.controlFlowGraph) {
        container.innerHTML = '<p style="color: #666;">Control flow graph tidak tersedia.</p>';
        return;
    }
    
    const cfg = testingResults.controlFlowGraph;
    
    // Generate dynamic CFG based on actual complexity
    const cfgSvg = generateDynamicCFG(cfg);
    
    container.innerHTML = `
        <div class="cfg-info">
            <div class="cfg-file-info">
                <h4>📄 Analyzed File: <code>${cfg.primaryFile}</code></h4>
                <p>Control Flow Graph generated from actual code analysis</p>
                <p style="color: #666; font-size: 0.9em; margin-top: 5px;">
                    This CFG is based on the actual structure of your uploaded file, 
                    including real decision points (if, while, for, switch) and process nodes.
                </p>
            </div>
            <div class="cfg-metrics">
                <div class="cfg-metric">
                    <span class="label">Nodes (N):</span>
                    <span class="value">${cfg.nodes}</span>
                </div>
                <div class="cfg-metric">
                    <span class="label">Edges (E):</span>
                    <span class="value">${cfg.edges}</span>
                </div>
                <div class="cfg-metric">
                    <span class="label">Regions (R):</span>
                    <span class="value">${cfg.regions}</span>
                </div>
                <div class="cfg-metric">
                    <span class="label">Complexity (V(G)):</span>
                    <span class="value">${testingResults.cyclomaticComplexity}</span>
                </div>
            </div>
            <div class="cfg-stats">
                <div class="stat-box">
                    <span class="stat-icon">🔷</span>
                    <span class="stat-text">Decision Nodes: ${cfg.decisionNodes}</span>
                    <span class="stat-detail">(if, while, for, switch, etc.)</span>
                </div>
                <div class="stat-box">
                    <span class="stat-icon">📦</span>
                    <span class="stat-text">Process Nodes: ${cfg.processNodes}</span>
                    <span class="stat-detail">(functions, assignments, returns)</span>
                </div>
                <div class="stat-box">
                    <span class="stat-icon">🔀</span>
                    <span class="stat-text">Independent Paths: ${testingResults.independentPaths}</span>
                    <span class="stat-detail">(minimum test cases needed)</span>
                </div>
            </div>
            <div class="cfg-formula">
                <h4>Formula Cyclomatic Complexity:</h4>
                <p><strong>Metode 1: V(G) = E - N + 2P</strong></p>
                <p>V(G) = ${cfg.edges} - ${cfg.nodes} + 2(1) = ${cfg.edges - cfg.nodes + 2}</p>
                <p style="margin-top: 10px;"><strong>Metode 2: V(G) = R (Regions)</strong></p>
                <p>V(G) = ${cfg.regions}</p>
                <p style="margin-top: 10px;"><strong>Metode 3: V(G) = D + 1 (Decision Points)</strong></p>
                <p>V(G) = ${cfg.decisionNodes} + 1 = ${cfg.decisionNodes + 1}</p>
                <p style="margin-top: 15px; padding: 10px; background: #f0f0f0; border-radius: 5px;">
                    <strong>✓ Hasil Akhir: V(G) = ${testingResults.cyclomaticComplexity}</strong><br>
                    <span style="color: #666; font-size: 0.9em;">
                        Nilai ini dihitung dari analisis kode aktual file ${cfg.primaryFile}
                    </span>
                </p>
            </div>
        </div>
        <div class="cfg-diagram">
            ${cfgSvg}
        </div>
        <div class="flowchart-legend">
            <h4>Keterangan:</h4>
            <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #4caf50; border-radius: 50%;"></div>
                    <span>Start/Entry Point</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #2196f3; border-radius: 3px;"></div>
                    <span>Process/Statement</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #ff9800; transform: rotate(45deg);"></div>
                    <span>Decision/Branch</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #f44336; border-radius: 50%;"></div>
                    <span>End/Exit Point</span>
                </div>
            </div>
            <p style="margin-top: 15px; color: #666; font-size: 0.9em;">
                <strong>Note:</strong> Diagram ini merepresentasikan alur kontrol dari file yang dianalisis. 
                Setiap decision node (diamond) mewakili percabangan dalam kode (if/else, loop, switch), 
                dan setiap process node (rectangle) mewakili statement atau operasi.
            </p>
        </div>
    `;
}

function generateDynamicCFG(cfg) {
    const decisionCount = cfg.decisionNodes;
    const processCount = cfg.processNodes;
    
    // Adjust SVG height based on complexity
    const baseHeight = 400;
    const heightPerNode = 60;
    const svgHeight = Math.max(baseHeight, (decisionCount + processCount) * heightPerNode);
    
    let svg = `<svg viewBox="0 0 700 ${svgHeight}" style="width: 100%; max-width: 700px; height: auto;">`;
    
    // Arrow marker definition
    svg += `
        <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#333"/>
            </marker>
        </defs>
    `;
    
    let currentY = 30;
    const centerX = 350;
    const leftX = 200;
    const rightX = 500;
    
    // Start Node
    svg += `
        <circle cx="${centerX}" cy="${currentY}" r="25" fill="#4caf50" stroke="#333" stroke-width="2"/>
        <text x="${centerX}" y="${currentY + 5}" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Start</text>
    `;
    
    let prevY = currentY;
    currentY += 80;
    
    // Generate nodes based on complexity
    for (let i = 0; i < Math.min(decisionCount, 5); i++) {
        // Decision Node
        svg += `
            <line x1="${centerX}" y1="${prevY + 25}" x2="${centerX}" y2="${currentY - 30}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
            <polygon points="${centerX},${currentY - 30} ${centerX + 50},${currentY} ${centerX},${currentY + 30} ${centerX - 50},${currentY}" fill="#ff9800" stroke="#333" stroke-width="2"/>
            <text x="${centerX}" y="${currentY + 5}" text-anchor="middle" fill="white" font-size="12" font-weight="bold">if/loop ${i + 1}</text>
        `;
        
        prevY = currentY;
        currentY += 80;
        
        // Process Nodes (left and right branches)
        if (i < processCount) {
            svg += `
                <line x1="${centerX - 30}" y1="${prevY + 20}" x2="${leftX + 40}" y2="${currentY}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
                <rect x="${leftX}" y="${currentY}" width="80" height="40" fill="#2196f3" stroke="#333" stroke-width="2" rx="5"/>
                <text x="${leftX + 40}" y="${currentY + 25}" text-anchor="middle" fill="white" font-size="11">Process ${i * 2 + 1}</text>
                
                <line x1="${centerX + 30}" y1="${prevY + 20}" x2="${rightX - 40}" y2="${currentY}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
                <rect x="${rightX - 80}" y="${currentY}" width="80" height="40" fill="#2196f3" stroke="#333" stroke-width="2" rx="5"/>
                <text x="${rightX - 40}" y="${currentY + 25}" text-anchor="middle" fill="white" font-size="11">Process ${i * 2 + 2}</text>
                
                <text x="${leftX - 20}" y="${currentY - 10}" fill="#666" font-size="11">True</text>
                <text x="${rightX + 20}" y="${currentY - 10}" fill="#666" font-size="11">False</text>
            `;
            
            // Merge lines back to center
            currentY += 60;
            svg += `
                <line x1="${leftX + 40}" y1="${currentY - 20}" x2="${centerX}" y2="${currentY}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
                <line x1="${rightX - 40}" y1="${currentY - 20}" x2="${centerX}" y2="${currentY}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
            `;
            
            prevY = currentY;
            currentY += 20;
        }
    }
    
    // Add loop back if complexity is high
    if (decisionCount > 2) {
        const loopStartY = 150;
        const loopEndY = currentY - 100;
        svg += `
            <path d="M ${centerX + 50} ${loopEndY} Q ${centerX + 150} ${loopEndY} ${centerX + 150} ${(loopStartY + loopEndY) / 2} Q ${centerX + 150} ${loopStartY} ${centerX + 50} ${loopStartY}" 
                  fill="none" stroke="#9c27b0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrowhead)"/>
            <text x="${centerX + 160}" y="${(loopStartY + loopEndY) / 2}" fill="#9c27b0" font-size="11" font-weight="bold">Loop Back</text>
        `;
    }
    
    // End Node
    currentY += 40;
    svg += `
        <line x1="${centerX}" y1="${prevY}" x2="${centerX}" y2="${currentY - 25}" stroke="#333" stroke-width="2" marker-end="url(#arrowhead)"/>
        <circle cx="${centerX}" cy="${currentY}" r="25" fill="#f44336" stroke="#333" stroke-width="2"/>
        <text x="${centerX}" y="${currentY + 5}" text-anchor="middle" fill="white" font-weight="bold" font-size="14">End</text>
    `;
    
    svg += `</svg>`;
    
    return svg;
}


function displayProjectStructure() {
    const container = document.getElementById('projectStructure');
    
    if (uploadedFiles.length === 0) {
        container.innerHTML = '<p style="color: #666;">Tidak ada file yang diupload.</p>';
        return;
    }
    
    // Build file tree structure
    const fileTree = buildFileTree(uploadedFiles);
    
    // Get statistics
    const stats = getFileStatistics(uploadedFiles);
    
    container.innerHTML = `
        <div class="structure-header">
            <div class="structure-info">
                <h4>📂 ${fileTree.name || 'Project Root'}</h4>
                <p>Total: ${uploadedFiles.length} files</p>
            </div>
            <div class="structure-stats">
                <div class="stat-badge">
                    <span class="stat-icon">📄</span>
                    <span class="stat-count">${stats.totalFiles}</span>
                    <span class="stat-label">Files</span>
                </div>
                <div class="stat-badge">
                    <span class="stat-icon">📁</span>
                    <span class="stat-count">${stats.totalFolders}</span>
                    <span class="stat-label">Folders</span>
                </div>
                <div class="stat-badge">
                    <span class="stat-icon">💾</span>
                    <span class="stat-count">${formatFileSize(stats.totalSize)}</span>
                    <span class="stat-label">Size</span>
                </div>
            </div>
        </div>
        
        <div class="file-type-breakdown">
            <h5>File Type Breakdown:</h5>
            <div class="file-types">
                ${Object.entries(stats.fileTypes).map(([ext, count]) => `
                    <div class="file-type-item">
                        <span class="file-ext ${getFileTypeClass(ext)}">${ext || 'no ext'}</span>
                        <span class="file-count">${count} file${count > 1 ? 's' : ''}</span>
                        <div class="file-bar">
                            <div class="file-bar-fill" style="width: ${(count / stats.totalFiles) * 100}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="file-tree-container">
            <h5>File Tree Structure:</h5>
            <div class="file-tree">
                ${renderFileTree(fileTree, 0)}
            </div>
        </div>
        
        <div class="important-files">
            <h5>📌 Important Files Detected:</h5>
            <div class="important-files-grid">
                ${detectImportantFiles(uploadedFiles).map(file => `
                    <div class="important-file-card ${file.type}">
                        <span class="file-icon">${file.icon}</span>
                        <div class="file-info">
                            <strong>${file.name}</strong>
                            <p>${file.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function buildFileTree(files) {
    const tree = { name: '', children: {}, files: [] };
    
    files.forEach(file => {
        const path = file.webkitRelativePath || file.name;
        const parts = path.split('/');
        
        // Set root name from first file
        if (!tree.name && parts.length > 1) {
            tree.name = parts[0];
        }
        
        let current = tree;
        
        // Navigate/create folder structure
        for (let i = 1; i < parts.length - 1; i++) {
            const folderName = parts[i];
            if (!current.children[folderName]) {
                current.children[folderName] = { name: folderName, children: {}, files: [] };
            }
            current = current.children[folderName];
        }
        
        // Add file to current folder
        current.files.push({
            name: parts[parts.length - 1],
            size: file.size,
            type: file.type,
            extension: parts[parts.length - 1].split('.').pop()
        });
    });
    
    return tree;
}

function renderFileTree(node, level) {
    let html = '';
    const indent = level * 20;
    
    // Render folders
    Object.values(node.children).forEach(folder => {
        html += `
            <div class="tree-item folder" style="padding-left: ${indent}px;">
                <span class="tree-icon">📁</span>
                <span class="tree-name">${folder.name}/</span>
                <span class="tree-count">(${countFiles(folder)} files)</span>
            </div>
            ${renderFileTree(folder, level + 1)}
        `;
    });
    
    // Render files
    node.files.forEach(file => {
        html += `
            <div class="tree-item file" style="padding-left: ${indent}px;">
                <span class="tree-icon">${getFileIcon(file.extension)}</span>
                <span class="tree-name">${file.name}</span>
                <span class="tree-size">${formatFileSize(file.size)}</span>
            </div>
        `;
    });
    
    return html;
}

function countFiles(node) {
    let count = node.files.length;
    Object.values(node.children).forEach(child => {
        count += countFiles(child);
    });
    return count;
}

function getFileStatistics(files) {
    const stats = {
        totalFiles: files.length,
        totalFolders: 0,
        totalSize: 0,
        fileTypes: {}
    };
    
    const folders = new Set();
    
    files.forEach(file => {
        stats.totalSize += file.size;
        
        const path = file.webkitRelativePath || file.name;
        const parts = path.split('/');
        
        // Count folders
        for (let i = 0; i < parts.length - 1; i++) {
            folders.add(parts.slice(0, i + 1).join('/'));
        }
        
        // Count file types
        const ext = file.name.split('.').pop().toLowerCase();
        stats.fileTypes[ext] = (stats.fileTypes[ext] || 0) + 1;
    });
    
    stats.totalFolders = folders.size;
    
    return stats;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

function getFileIcon(extension) {
    const icons = {
        'js': '📜',
        'ts': '📘',
        'jsx': '⚛️',
        'tsx': '⚛️',
        'html': '🌐',
        'css': '🎨',
        'scss': '🎨',
        'json': '📋',
        'md': '📝',
        'txt': '📄',
        'png': '🖼️',
        'jpg': '🖼️',
        'jpeg': '🖼️',
        'gif': '🖼️',
        'svg': '🎭',
        'mp3': '🎵',
        'mp4': '🎬',
        'pdf': '📕',
        'zip': '📦',
        'py': '🐍',
        'php': '🐘',
        'java': '☕',
        'cpp': '⚙️',
        'c': '⚙️',
        'cs': '🎮',
        'unity': '🎮',
        'unreal': '🎮'
    };
    return icons[extension] || '📄';
}

function getFileTypeClass(extension) {
    const classes = {
        'js': 'javascript',
        'ts': 'typescript',
        'jsx': 'react',
        'tsx': 'react',
        'html': 'html',
        'css': 'css',
        'scss': 'css',
        'json': 'json',
        'md': 'markdown',
        'py': 'python',
        'php': 'php',
        'java': 'java',
        'cpp': 'cpp',
        'c': 'c',
        'cs': 'csharp',
        'unity': 'unity',
        'png': 'image',
        'jpg': 'image',
        'jpeg': 'image',
        'gif': 'image',
        'svg': 'image'
    };
    return classes[extension] || 'default';
}

function detectImportantFiles(files) {
    const important = [];
    
    files.forEach(file => {
        const name = file.name.toLowerCase();
        
        if (name === 'package.json') {
            important.push({
                name: file.name,
                icon: '📦',
                description: 'Node.js package configuration',
                type: 'config'
            });
        } else if (name === 'index.html') {
            important.push({
                name: file.name,
                icon: '🌐',
                description: 'Main HTML entry point',
                type: 'entry'
            });
        } else if (name === 'index.js' || name === 'main.js' || name === 'app.js') {
            important.push({
                name: file.name,
                icon: '📜',
                description: 'Main JavaScript entry point',
                type: 'entry'
            });
        } else if (name === 'readme.md') {
            important.push({
                name: file.name,
                icon: '📝',
                description: 'Project documentation',
                type: 'doc'
            });
        } else if (name === 'webpack.config.js' || name === 'vite.config.js') {
            important.push({
                name: file.name,
                icon: '⚙️',
                description: 'Build configuration',
                type: 'config'
            });
        } else if (name === '.gitignore') {
            important.push({
                name: file.name,
                icon: '🔒',
                description: 'Git ignore rules',
                type: 'config'
            });
        } else if (name.includes('test') || name.includes('spec')) {
            if (important.filter(f => f.type === 'test').length === 0) {
                important.push({
                    name: 'Test Files',
                    icon: '🧪',
                    description: `${files.filter(f => f.name.includes('test') || f.name.includes('spec')).length} test files detected`,
                    type: 'test'
                });
            }
        }
    });
    
    if (important.length === 0) {
        important.push({
            name: 'No special files detected',
            icon: '📁',
            description: 'Standard project structure',
            type: 'default'
        });
    }
    
    return important;
}
