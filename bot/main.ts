#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';

// Read input from stdin
const input = fs.readFileSync(0, 'utf8');

// Process each line
const lines = input.split('\n');
const output = lines.map(line => {
  return line.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      return char.toUpperCase();
    } else if (char >= 'A' && char <= 'Z') {
      return char.toLowerCase();
    } else {
      return char;
    }
  }).join('');
}).join('\n');

// Write output to stdout
fs.writeFileSync(1, output + '\n');
