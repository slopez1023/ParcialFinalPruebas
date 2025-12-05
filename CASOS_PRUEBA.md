# Casos de Prueba E2E - Sistema de Reserva de Citas

## Técnicas de Seleccion de Datos Aplicadas

### 1. Particiones de Equivalencia
Se dividieron los datos de entrada en clases que se esperan que el sistema maneje de la misma forma.

### 2. Valores Limite
Se probaron valores en los límites de los rangos aceptables.

### 3. Datos Validos e Invalidos
Se probaron tanto datos correctos como incorrectos para verificar la validación.

## Casos de Prueba Implementados

### CP-01: Flujo Completo Exitoso
Objetivo: Validar el flujo completo de registro y agendamiento
Datos: 
- Nombre: Juan Perez
- Email: juan.perez@email.com (formato valido)
- Telefono: 3001234567 (10 digitos)
- Fecha: 2025-12-15
- Hora: 10:00
Razon: Se eligió este caso de pruebas para verificar que el flujo principal funciona correctamente con datos validos tipicos.

### CP-02: Email Invalido
Objetivo: Validar que el sistema rechaza emails con formato incorrecto
Datos:
- Email: email-invalido (sin @ ni dominio)
Razon: Este caso de pruebas se utilizó para la partición inválida de formato de email. Valor que no cumple con el patron de email.

### CP-03: Campos Vacios en Registro
Objetivo: Validar que todos los campos son obligatorios
Datos: Formulario vacio
Razon: Con este caso de prueba se verifica la validacion de campos requeridos. Caso de datos faltantes.

### CP-04: Telefono Invalido
Objetivo: Validar que solo se aceptan telefonos de 10 digitos
Datos:
- Telefono: 123 (menos de 10 digitos)
Razon: Se eligió este caso de pruebas para verificar cuando el valor esté fuera del rango aceptable. Partición inválida por longitud menor.

### CP-05: Horario Ocupado
Objetivo: Verificar que no se pueden agendar dos citas en el mismo horario con el mismo doctor
Datos:
- Dos pacientes diferentes
- Mismo doctor (Dr. Martinez)
- Misma fecha y hora (2025-12-20 14:00)
Razon: Este caso se eligió para validar la regla de negocio crítica. Caso de conflicto de recursos.

### CP-06: Cancelacion de Cita
Objetivo: Validar que una cita se puede cancelar correctamente
Datos:
- Paciente: Laura Torres
- Cita previamente agendada
Razon: Se eligió este caso para verificar la funcionalidad de cancelación. Flujo alternativo importante.

### CP-07: Campos Vacios en Agendamiento
Objetivo: Validar que no se puede agendar sin seleccionar paciente y doctor
Datos: Formulario de cita vacio
Razon: Este caso fue elegido para verificar validación de campos obligatorios en segundo formulario.

### CP-08: Email Formato Limite Valido
Objetivo: Probar el limite inferior de formato de email valido
Datos:
- Email: a@b.co (minimo formato valido)
Razon: Este caso fue elegido para verificar el valor limite minimo aceptable, que el formato mas corto válido funciona.

### CP-09: Telefono con 10 Digitos Exactos
Objetivo: Validar el limite exacto de longitud de telefono
Datos:
- Telefono: 1234567890 (exactamente 10 digitos)
Razon: Este caso se eligió para verificar un valor en el limite aceptable. Partición válida con longitud exacta.

### CP-10: Telefono con Menos de 10 Digitos
Objetivo: Validar rechazo de telefonos cortos
Datos:
- Telefono: 123456789 (9 digitos)
Razon: Se eligió este caso de prueba para verificar un valor límite justo debajo del mínimo. Partición inválida por un dígito menos.

### CP-11: Email Duplicado
Objetivo: Verificar que no se permiten emails duplicados
Datos:
- Dos intentos de registro con mismo email: pablo@email.com
Razon: Se eligió este caso de pruebas para validar la unicidad de email. Caso de dato duplicado en el sistema.

### CP-12: Mismo Horario Diferente Doctor
Objetivo: Validar que el mismo horario esta disponible para doctores diferentes
Datos:
- Misma fecha y hora (2025-12-22 09:00)
- Dr. Martinez y Dra. Rodriguez
Razon: Se eligió este caso de pruebas para verificar que la validación de horario es específica por doctor. Caso de independencia de recursos.

## Resumen

Total de casos: 12
- Casos con datos validos: 6
- Casos con datos invalidos: 6
- Aplicacion de valores limite: 4 casos
- Aplicacion de particiones: 7 casos
- Validaciones de reglas de negocio: 3 casos
