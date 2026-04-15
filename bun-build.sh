#!/bin/bash

# Define targets
targets=(
  "bun-linux-x64"
  "bun-linux-arm64"
  "bun-windows-x64"
  "bun-windows-arm64"
  "bun-darwin-x64"
  "bun-darwin-arm64"
)

# Create build directory
mkdir -p build

for target in "${targets[@]}"; do
  # Remove 'bun-' prefix for the filename
  filename=${target#bun-}
  echo "Building for $target..."
  
  # Determine output filename (add .exe for windows)
  output="build/iroko-$filename"
  if [[ $target == *"windows"* ]]; then
    output="$output.exe"
  fi

  bun build ./test-request.js \
    --compile \
    --minify \
    --bytecode \
    --target="$target" \
    --outfile="$output"
done

echo "Builds completed in ./build directory."
