# Whasi Calendar Proxy

Proxy service para redireccionar peticiones del dominio www.whasi.io al backend de Supabase.

## 🚀 Características

- Proxy inverso para el calendario de Whasi
- Health checks integrados
- Logging detallado
- Manejo de errores robusto
- Docker optimizado con usuario no-root
- SSL/HTTPS support

## 📋 Requisitos

- Node.js 18+
- Docker (opcional)

## 🛠️ Instalación

### Opción 1: Con npm

```bash
npm install
npm start
```

### Opción 2: Con Docker

```bash
docker build -t whasi-calendar-proxy .
docker run -p 3000:3000 whasi-calendar-proxy
```

## 🌐 Endpoints

- `GET /` - Página principal
- `GET /health` - Health check
- `GET /calendar/:phoneNumber.ics?token=:token` - Calendario proxy

## 📝 Ejemplo de uso

```bash
# Health check
curl https://www.whasi.io/health

# Obtener calendario
curl https://www.whasi.io/calendar/5491130633222.ics?token=3971126b8ecd62b9b3e6f29b3111daa2
```

## 🔧 Configuración

### Variables de entorno

- `PORT` - Puerto del servidor (default: 3000)

## 📦 Despliegue en Easypanel

1. Conecta tu repositorio de GitHub
2. Configura el servicio como tipo "App"
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Port: 3000
6. Agrega el dominio: `www.whasi.io`

## 📊 Logs

El servidor genera logs detallados de:
- Peticiones entrantes
- Proxying a Supabase
- Respuestas
- Errores

## 🔒 Seguridad

- Usuario no-root en Docker
- Health checks automáticos
- Manejo de errores sin exposición de información sensible

## 📄 Licencia

MIT
