# Тестовое задание для EM

## Установка
```
bun i
bunx prisma generate
bun start
```

# Схема REST API

### POST /api/register
Регистрация в приложении

```typescript
{
  email: string,
  password: string,        // От 6 символов
  firstName: string,
  lastName: string,
  patronymic?: string,
  birthDate: Date,         // dd.MM.yyyy
  role?: UserRole
}
```

### POST /api/login
Авторизация в приложения

```typescript
{
  email: string,
  password: string         // От 6 символов
}
```

### GET /api/user?take=1&skip=2
Получить список юзеров

### GET /api/user/:id
Получить юзера по ID

### PATCH /api/user/:id/ban
Забанить юзера по ID

### PATCH /api/user/:id/unban
Разабанить юзера по ID
