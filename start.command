#!/bin/bash

# Navigate to the directory where this script is located
cd "$(dirname "$0")"

echo "Memulai proyek Truth or Truth..."

# Install dependencies if they are not installed (optional but good practice)
npm install

# Run the development server
npm run dev
