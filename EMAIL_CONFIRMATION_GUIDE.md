# Guía de Confirmación de Email - biofuwed

## Flujo de Registro y Confirmación de Email

### 1. Creación de Cuenta
**Página:** `/auth/sign-up`

El usuario completa:
- Email
- Contraseña (mínimo 6 caracteres)
- Confirmación de contraseña

Al hacer clic en "Registrarse":
- Se crea una cuenta en Supabase Auth
- Se envía un email de confirmación a la dirección proporcionada
- El usuario es redirigido a `/auth/sign-up-success`

### 2. Página de Éxito
**Página:** `/auth/sign-up-success`

Muestra:
- Confirmación de que se creó la cuenta
- Instrucciones paso a paso sobre qué hacer
- Recordatorio de revisar spam
- Botones para:
  - Ir a Iniciar Sesión (después de confirmar email)
  - Volver a Inicio

### 3. Confirmación de Email
El usuario debe:

1. **Revisar su email** (carpeta Inbox o Spam)
2. **Hacer clic en el link de confirmación** enviado por Supabase
3. **Será redirigido automáticamente** a `/auth/callback?code=...`

### 4. Callback Handler
**Archivo:** `app/auth/callback/route.ts`

Procesa:
- Extrae el código de confirmación del URL
- Intercambia el código por una sesión válida
- Redirige al usuario a `/foods` (página principal de contenido)
- Si hay error, redirige a `/auth/error`

### 5. Iniciar Sesión
**Página:** `/auth/login`

Después de confirmar email, el usuario puede:
- Ingresar email
- Ingresar contraseña
- Hacer clic en "Iniciar Sesión"
- Será redirigido a `/foods`

## Variables de Entorno Requeridas

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
```

## Configuración Supabase

Para que Supabase envíe emails:

1. Ir a Authentication > Email Templates
2. Verificar que "Confirmation" está habilitado
3. Personalizar el template si es necesario
4. El link de confirmación apunta a: `{site_url}/auth/callback?token={token}&type=signup`

## Troubleshooting

### Email no llega
- Revisar carpeta de Spam
- Esperar unos minutos (puede tardar)
- El link tiene validez de 24 horas

### Link inválido
- El link expiró después de 24 horas
- Hacer un nuevo registro
- Usar "Resend Confirmation Email" si está disponible

### Error durante confirmación
- Verificar que Supabase está correctamente configurado
- Revisar que las variables de entorno son correctas
- Consultar logs en `/auth/error`

## Flujo Resumido

```
Usuario → Registrarse → Email enviado → Revisar email → Confirmar email
    ↓                                                        ↓
Sign-Up Success                                        Callback Handler
                                                            ↓
                                                    Iniciar Sesión
                                                            ↓
                                                        Acceso a biofuwed
```
