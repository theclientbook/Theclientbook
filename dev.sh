#!/bin/bash
# Kill any process on port 5173
kill $(lsof -ti:5173) 2>/dev/null

# Open Terminal and start the dev server
osascript -e 'tell application "Terminal"
  activate
  do script "cd /Users/mac/Documents/olivia/olivia-landing/artifacts/the-client-book && PORT=5173 BASE_PATH=/ npx pnpm dev"
end tell'

echo "Opening dev server at http://localhost:5173"
