import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Global prefix
  const apiPrefix = configService.get<string>('app.apiPrefix');
  app.setGlobalPrefix(apiPrefix);

  // Security headers
  app.use(helmet());

  // CORS
  app.enableCors({
    origin: configService.get<string[]>('app.allowedOrigins'),
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw error if non-whitelisted values are provided
      transform: true, // Automatically transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('NestJS Auth & RBAC Starter API')
    .setDescription(
      'Production-ready NestJS API with Authentication and Role-Based Access Control',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Authentication', 'User authentication endpoints')
    .addTag('Users', 'User management endpoints')
    .addTag('Roles', 'Role management endpoints')
    .addTag('Permissions', 'Permission management endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // Start server
  const port = configService.get<number>('app.port');
  await app.listen(port);

  console.log(`
  ╔═════════════════════════════════════════════════════════════════╗
  ║                                                                 ║
  ║   NestJS Auth & RBAC Starter                                    ║
  ║                                                                 ║
  ║   Server is running on: http://localhost:${port}                ║
  ║   API Prefix: /${apiPrefix}                                     ║
  ║   Swagger Docs: http://localhost:${port}/api/docs               ║
  ║                                                                 ║
  ║   Environment: ${configService.get('app.nodeEnv')}║
  ║                                                                 ║
  ╚═════════════════════════════════════════════════════════════════╝
  `);
}

bootstrap();
