const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5173');
  await page.screenshot({ path: 'C:\\Users\\thase\\OneDrive\\デスクトップ\\work_claude_code\\todo\\verify_initial.png' });
  // Add a todo
  await page.fill('.new-todo', 'Buy groceries');
  await page.keyboard.press('Enter');
  await page.screenshot({ path: 'C:\\Users\\thase\\OneDrive\\デスクトップ\\work_claude_code\\todo\\verify_added.png' });
  // Toggle complete
  await page.click('.todo-toggle');
  await page.screenshot({ path: 'C:\\Users\\thase\\OneDrive\\デスクトップ\\work_claude_code\\todo\\verify_completed.png' });
  // Filter active
  await page.click('button:has-text("Active")');
  await page.screenshot({ path: 'C:\\Users\\thase\\OneDrive\\デスクトップ\\work_claude_code\\todo\\verify_filter_active.png' });
  await browser.close();
  console.log('done');
})();
