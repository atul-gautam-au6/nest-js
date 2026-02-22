# Plan: NestJS Beginner Series - Code Branches

## Overview
Create working NestJS code for each beginner blog post (Day 3-12) in the `nest-app` project. Each day gets its own git branch. Code builds progressively — each branch contains all previous day's code plus new additions.

## Branch Strategy

### Step 1: `main` branch — Base Setup (Day 1-2)
- Commit the fresh NestJS app as-is (covers Day 1: "What is NestJS" + Day 2: "Setting Up")
- Files: default `main.ts`, `app.module.ts`, `app.controller.ts`, `app.service.ts`

### Step 2: `day-03-controllers` branch
**Blog: Controllers, HTTP Requests & Routing**
- Create `src/users/users.controller.ts` — Full CRUD with `@Get`, `@Post`, `@Put`, `@Delete`
- Route params (`@Param`), query strings (`@Query`), request body (`@Body`), headers (`@Headers`)
- Status codes with `@HttpCode`, custom `@Header` responses
- Register controller in `app.module.ts`

### Step 3: `day-04-providers-di` branch
**Blog: Providers, Services & Dependency Injection**
- Create `src/users/users.service.ts` — Injectable service with in-memory array CRUD
- Wire `UsersController` to use `UsersService` via constructor injection
- Demonstrate `@Injectable()` decorator and DI pattern

### Step 4: `day-05-modules` branch
**Blog: Modules & Organizing Application**
- Create `src/users/users.module.ts` — Feature module encapsulating controller + service
- Create `src/products/products.module.ts`, `products.controller.ts`, `products.service.ts` — Second feature module
- Create `src/shared/shared.module.ts` with a `LoggerService` — Shared module with exports
- Update `app.module.ts` to import feature modules
- Demonstrate module organization and `exports`/`imports`

### Step 5: `day-06-dtos-validation` branch
**Blog: DTOs & Validation with class-validator**
- Install `class-validator` and `class-transformer`
- Create `src/users/dto/create-user.dto.ts` with validation decorators (`@IsString`, `@IsEmail`, `@MinLength`, etc.)
- Create `src/users/dto/update-user.dto.ts` with `PartialType`
- Create `src/products/dto/create-product.dto.ts`
- Enable `ValidationPipe` globally in `main.ts` with `whitelist: true`, `transform: true`

### Step 6: `day-07-exception-filters` branch
**Blog: Exception Handling & Filters**
- Create `src/common/filters/http-exception.filter.ts` — Custom exception filter with `@Catch`
- Create `src/common/exceptions/user-not-found.exception.ts` — Custom exception class
- Use `HttpException`, `NotFoundException`, `BadRequestException` in services
- Register global exception filter in `main.ts`

### Step 7: `day-08-middleware` branch
**Blog: Middleware & Request Pipeline**
- Create `src/common/middleware/logger.middleware.ts` — Class-based logging middleware
- Create `src/common/middleware/request-time.middleware.ts` — Functional middleware for timing
- Apply middleware via `configure()` in `AppModule` using `NestModule` interface
- Demonstrate `forRoutes()` and route filtering

### Step 8: `day-09-pipes` branch
**Blog: Pipes — Transformation & Validation**
- Create `src/common/pipes/parse-int.pipe.ts` — Custom ParseInt pipe
- Create `src/common/pipes/trim-string.pipe.ts` — String trimming pipe
- Use built-in `ParseIntPipe`, `ParseBoolPipe`, `DefaultValuePipe` in controllers
- Demonstrate parameter-level and method-level pipe binding

### Step 9: `day-10-guards` branch
**Blog: Guards — Authentication & Authorization**
- Create `src/common/guards/auth.guard.ts` — Simple token-based auth guard with `CanActivate`
- Create `src/common/guards/roles.guard.ts` — Role-based authorization guard
- Create `src/common/decorators/roles.decorator.ts` — `@Roles()` custom decorator using `SetMetadata`
- Apply guards at controller and method level using `@UseGuards()`
- Use `Reflector` to read metadata

### Step 10: `day-11-interceptors` branch
**Blog: Interceptors — Request & Response Transformation**
- Create `src/common/interceptors/logging.interceptor.ts` — Logs method name + execution time
- Create `src/common/interceptors/transform.interceptor.ts` — Wraps responses in `{ data, statusCode, timestamp }`
- Create `src/common/interceptors/timeout.interceptor.ts` — Request timeout using RxJS
- Apply interceptors globally and at controller level

### Step 11: `day-12-configuration` branch
**Blog: Configuration & Environment Variables**
- Install `@nestjs/config` and `joi`
- Create `.env.example` with sample environment variables (PORT, DB_HOST, JWT_SECRET, etc.)
- Create `src/config/configuration.ts` — Configuration factory function
- Create `src/config/validation.ts` — Joi validation schema for env vars
- Use `ConfigModule.forRoot()` in `AppModule`
- Inject `ConfigService` in services
- Create `src/config/database.config.ts` — Namespaced config example

## Git Workflow
1. Commit base app on `main`
2. For each day (3-12): create branch from previous branch, add code, commit
3. Each branch name: `day-XX-topic`
4. Each commit message: descriptive of what was added

## Dependencies to Install (across branches)
- Day 6: `class-validator`, `class-transformer`
- Day 12: `@nestjs/config`, `joi`
