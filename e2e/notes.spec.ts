import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
test("AC-3 persistence, logout and isolation", async ({ page }) => {
  await page.goto("/");
  const signup = async () => {
    await page.getByLabel("Correo de prueba").fill(`${randomUUID()}@example.com`);
    await page.getByLabel("Contraseña").fill(randomUUID());
    await page.getByRole("button", { name: "Crear cuenta local" }).click();
    await expect(page.getByRole("heading", { name: "Mis notas" })).toBeVisible({ timeout: 30000 });
  };
  await signup();
  await page.getByLabel("Nueva nota").fill("Nota privada");
  await page.getByText("Guardar nota").click();
  await expect(page.getByText("Nota privada", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Nota privada", { exact: true })).toBeVisible();
  await page.getByText("Salir").click();
  await expect(page.getByLabel("Correo de prueba")).toBeVisible();
  await signup();
  await expect(page.getByText("Todavía no tienes notas.")).toBeVisible();
  await expect(page.getByText("Nota privada", { exact: true })).toHaveCount(0);
});
