import { NestFactory } from '@nestjs/core'
import { ValidationPipe, Logger } from '@nestjs/common'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const corsOrigin = process.env.CORS_ORIGIN?.split(',').map((o) => o.trim())
  app.enableCors({
    origin: corsOrigin && corsOrigin.length ? corsOrigin : true,
    methods: ['GET', 'POST', 'OPTIONS'],
  })

  // Catalog images can be a few hundred KB and rooms up to ~10MB.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  )

  const port = Number(process.env.PORT) || 4000
  await app.listen(port)
  Logger.log(`Rug Visualizer backend listening on http://localhost:${port}`, 'Bootstrap')
}

bootstrap()
