import { test, expect, Locator } from '@playwright/test'



test("fill Method", async ({ page }) => {
// 1. Key Press
await page.keyboard.press('Enter');

// 2. Type Text (character by character)
await page.keyboard.type('Hello World');

// 3. Insert Text (directly)
await page.keyboard.insertText('Hello World');

// 4. Key Down
await page.keyboard.down('Shift');

// 5. Key Up
await page.keyboard.up('Shift');

// 6. Keyboard Shortcut
await page.keyboard.press('Control+C');

// 7. Select All
await page.keyboard.press('Control+A');

// 8. Copy
await page.keyboard.press('Control+C');

// 9. Paste
await page.keyboard.press('Control+V');

// 10. Cut
await page.keyboard.press('Control+X');

// 11. Delete
await page.keyboard.press('Backspace');
await page.keyboard.press('Delete');

// 12. Tab Navigation
await page.keyboard.press('Tab');
await page.keyboard.press('Shift+Tab');

// 13. Arrow Key Navigation
await page.keyboard.press('ArrowDown');
await page.keyboard.press('ArrowUp');
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('ArrowRight');

// 14. Home and End
await page.keyboard.press('Home');
await page.keyboard.press('End');

// 15. Page Up and Page Down
await page.keyboard.press('PageUp');
await page.keyboard.press('PageDown');

// 16. Enter Key
await page.keyboard.press('Enter');

// 17. Escape Key
await page.keyboard.press('Escape');

// 18. Function Keys
await page.keyboard.press('F1');
await page.keyboard.press('F5');
await page.keyboard.press('F12');

// 19. Modifier Keys
await page.keyboard.press('Shift+Tab');
await page.keyboard.press('Control+A');
await page.keyboard.press('Alt+ArrowDown');

// 20. Sequential Key Presses
await page.keyboard.press('Shift+ArrowRight');
await page.keyboard.press('Backspace');
await page.keyboard.press('Enter');

}) 