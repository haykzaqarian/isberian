# Rug Visualizer — NestJS Backend

A standalone NestJS service that composites a catalog rug into a user's room
photo at its true real-world scale using OpenAI `gpt-image-1`.

The Next.js frontend in `../frontend` calls this service for preview generation.
Set `NEXT_PUBLIC_API_URL=http://localhost:4000` in the frontend `.env.local`.

## Endpoints

| Method | Path                | Description                                            |
| ------ | ------------------- | ------------------------------------------------------ |
| GET    | `/health`           | Liveness check.                                        |
| GET    | `/rugs`             | Returns the mock rug catalog.                          |
| POST   | `/generate-preview` | Composites the chosen rug into the supplied room photo.|

### `POST /generate-preview`

Request: `multipart/form-data`

| Field       | Type   | Required | Notes                                              |
| ----------- | ------ | -------- | -------------------------------------------------- |
| `roomImage` | File   | yes      | JPG, PNG, or WebP, up to 10MB.                     |
| `rugId`     | string | yes      | Must match an id from `GET /rugs`.                |
| `roomSize`  | string | no       | `small` \| `medium` \| `large` \| `very-large`.   |

The rug product image is loaded server-side from the trusted catalog by `rugId`
— the client never supplies the rug image. Both the room and the rug image are
sent to `gpt-image-1`, which composites the rug onto the floor at true scale.

Response:

```json
{
  "image": "data:image/png;base64,...."
}
```

## Architecture

```
src/
  main.ts                       # bootstrap, CORS, global validation
  app.module.ts                 # root module
  catalog/rug-catalog.ts        # mock rugs with true real-world dimensions
  preview/
    preview.controller.ts       # HTTP layer
    preview.service.ts          # validation, decoding, orchestration
    prompt.builder.ts           # builds the scale-accurate edit prompt
    openai-image.service.ts     # OpenAI Images API wrapper (gpt-image-1)
    dto/generate-preview.dto.ts # validates rugId + roomSize (file handled by interceptor)
```

The service layer is intentionally separated from the OpenAI client so the
provider can be swapped without touching the controller.

## Setup

```bash
cd backend
cp .env.example .env   # then set OPENAI_API_KEY
npm install
npm run start:dev
```

The server listens on `http://localhost:4000` by default. The frontend uses
`NEXT_PUBLIC_API_URL` (defaults to `http://localhost:4000`) to reach this service.
