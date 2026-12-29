#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Read the input file
const inputFile = path.join(__dirname, 'input', process.argv[2]);
const inputContent = fs.readFileSync(inputFile, 'utf8');

// Parse the CSV content
const lines = inputContent.split(/\r?\n/).filter(line => line.trim() !== '');
const headers = lines[0].split(',');
const dataRows = lines.slice(1);

// Initialize sums for each column
const columnSums = new Array(headers.length).fill(0);

// Process each data row
dataRows.forEach(row => {
  const values = row.split(',');
  values.forEach((value, index) => {
    if (value.trim() !== '') {
      const num = parseInt(value, 10);
      if (!isNaN(num)) {
        columnSums[index] += num;
      }
    }
  });
});

// Write the output file
const outputFile = path.join(__dirname, 'output', process.argv[2]);
fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, headers.map((header, index) => `${header} ${columnSums[index]}`).join('\n') + '\n');