import { test, expect } from "@playwright/test";

test("главная страница загружается и отображает кнопку «Сменить имя»", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Сменить имя" })).toBeVisible();
});
