import { test, expect } from '@playwright/test';

test.describe('Sistema de Reserva de Citas - Flujo Completo', () => {
  
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3000/api/reset');
    await page.goto('/');
  });

  test('registro exitoso de paciente y agendamiento de cita', async ({ page }) => {
    await page.fill('#nombre', 'Santiago Cardona López');
    await page.fill('#email', 'santiago.cardona@email.com');
    await page.fill('#telefono', '3001234567');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('Paciente registrado exitosamente');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Santiago Cardona López' });
    await page.selectOption('#doctor-select', '1');
    await page.fill('#fecha', '2025-12-15');
    await page.fill('#hora', '10:00');
    await page.click('#form-cita button[type="submit"]');
    
    await expect(page.locator('#mensaje-cita')).toContainText('Cita agendada exitosamente');
    
    await page.waitForTimeout(1000);
    
    const citaItem = page.locator('.cita-item').filter({ hasText: 'Santiago Cardona López' });
    await expect(citaItem).toContainText('Santiago Cardona López');
    await expect(citaItem).toContainText('Dr. Martinez');
  });

  test('validacion de email invalido', async ({ page }) => {
    await page.fill('#nombre', 'Juan Manuel Pinzón');
    await page.fill('#telefono', '3009876543');
    
    await page.evaluate(() => {
      const email = document.getElementById('email');
      email.type = 'text';
      email.value = 'email-invalido';
    });
    
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    await expect(page.locator('#mensaje-paciente')).toContainText('Email invalido');
  });

  test('validacion de campos vacios en registro', async ({ page }) => {
    await page.click('button[type="submit"]');
    
    const nombre = page.locator('#nombre');
    await expect(nombre).toHaveAttribute('required', '');
  });

  test('validacion de telefono invalido', async ({ page }) => {
    await page.fill('#nombre', 'Juan Camilo Arias');
    await page.fill('#email', 'juancamilo@email.com');
    await page.fill('#telefono', '123');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('Telefono invalido');
  });

  test('intento de agendar cita en horario ocupado', async ({ page }) => {
    await page.fill('#nombre', 'Sebastián Hoyos');
    await page.fill('#email', 'sebastian@email.com');
    await page.fill('#telefono', '3111234567');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Sebastián Hoyos' });
    await page.selectOption('#doctor-select', '1');
    await page.fill('#fecha', '2025-12-20');
    await page.fill('#hora', '14:00');
    await page.click('#form-cita button[type="submit"]');
    
    await page.waitForTimeout(500);
    
    await page.fill('#nombre', 'Pedro Ramirez');
    await page.fill('#email', 'pedro@email.com');
    await page.fill('#telefono', '3221234567');
    await page.click('#form-paciente button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Pedro Ramirez' });
    await page.selectOption('#doctor-select', '1');
    await page.fill('#fecha', '2025-12-20');
    await page.fill('#hora', '14:00');
    await page.click('#form-cita button[type="submit"]');
    
    await expect(page.locator('#mensaje-cita')).toContainText('El horario ya esta ocupado');
  });

  test('cancelacion de cita exitosa', async ({ page }) => {
    await page.fill('#nombre', 'Karen López');
    await page.fill('#email', 'karen@email.com');
    await page.fill('#telefono', '3331234567');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Karen López' });
    await page.selectOption('#doctor-select', '2');
    await page.fill('#fecha', '2025-12-18');
    await page.fill('#hora', '11:00');
    await page.click('#form-cita button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    const citaInicial = page.locator('.cita-item').filter({ hasText: 'Karen López' });
    await expect(citaInicial).toBeVisible();
    
    page.on('dialog', dialog => dialog.accept());
    
    await citaInicial.locator('button.btn-cancelar').click();
    
    await page.waitForTimeout(1000);
    
    const citaCancelada = page.locator('.cita-item').filter({ hasText: 'Karen López' });
    await expect(citaCancelada).not.toBeVisible();
  });

  test('validacion de campos vacios en agendamiento', async ({ page }) => {
    await page.fill('#nombre', 'Sofia Mendez');
    await page.fill('#email', 'sofia@email.com');
    await page.fill('#telefono', '3441234567');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.click('#form-cita button[type="submit"]');
    
    const selectPaciente = page.locator('#paciente-select');
    await expect(selectPaciente).toHaveAttribute('required', '');
  });

  test('validacion de email con formato limite valido', async ({ page }) => {
    await page.fill('#nombre', 'Roberto Silva');
    await page.fill('#email', 'a@b.co');
    await page.fill('#telefono', '3551234567');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('Paciente registrado exitosamente');
  });

  test('validacion de telefono con 10 digitos exactos', async ({ page }) => {
    await page.fill('#nombre', 'Diana López');
    await page.fill('#email', 'diana@email.com');
    await page.fill('#telefono', '1234567890');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('Paciente registrado exitosamente');
  });

  test('validacion de telefono con menos de 10 digitos', async ({ page }) => {
    await page.fill('#nombre', 'Miguel Ortiz');
    await page.fill('#email', 'miguel@email.com');
    await page.fill('#telefono', '123456789');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('Telefono invalido');
  });

  test('intento de registrar email duplicado', async ({ page }) => {
    await page.fill('#nombre', 'Jaime Cardona');
    await page.fill('#email', 'jaime@email.com');
    await page.fill('#telefono', '3661234567');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.fill('#nombre', 'Jaime Cardona Segundo');
    await page.fill('#email', 'jaime@email.com');
    await page.fill('#telefono', '3771234567');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#mensaje-paciente')).toContainText('El email ya esta registrado');
  });

  test('validacion de seleccion de doctor diferente mismo horario', async ({ page }) => {
    await page.fill('#nombre', 'Luisa Morales');
    await page.fill('#email', 'luisa@email.com');
    await page.fill('#telefono', '3881234567');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Luisa Morales' });
    await page.selectOption('#doctor-select', '1');
    await page.fill('#fecha', '2025-12-22');
    await page.fill('#hora', '09:00');
    await page.click('#form-cita button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.fill('#nombre', 'Fernando Ruiz');
    await page.fill('#email', 'fernando@email.com');
    await page.fill('#telefono', '3991234567');
    await page.click('#form-paciente button[type="submit"]');
    
    await page.waitForTimeout(1000);
    
    await page.selectOption('#paciente-select', { label: 'Fernando Ruiz' });
    await page.selectOption('#doctor-select', '2');
    await page.fill('#fecha', '2025-12-22');
    await page.fill('#hora', '09:00');
    await page.click('#form-cita button[type="submit"]');
    
    await expect(page.locator('#mensaje-cita')).toContainText('Cita agendada exitosamente');
  });

});
