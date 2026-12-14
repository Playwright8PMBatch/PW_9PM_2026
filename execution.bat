@echo off

echo Installing dependencies and running tests...
call npm ci

echo Installing Playwright browsers...
call npx playwright install

echo Running Playwright tests...
call npx playwright test