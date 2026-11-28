# Entrevista técnica

## Requisitos

- Node 22

## Preparación

Clona este repositorio y, dentro de la carpeta:

```sh
npm install
npm run typecheck
```

## Instrucciones

Las instrucciones de la etapa actual están en `docs/`. Empieza por `docs/etapa-1.md`.

## Al terminar la Etapa 1

Guarda tu trabajo:

```sh
git add -A && git commit -m "Etapa 1"
```

## Para empezar la Etapa 2

Solo cuando el entrevistador te lo indique:

```sh
git pull --no-rebase --no-edit
npm run stage2
```

## Al terminar la Etapa 2

Guarda tu trabajo y genera el archivo de entrega:

```sh
git add -A && git commit -m "Etapa 2"
git bundle create entrega.bundle --all
```

Envía el archivo `entrega.bundle` al entrevistador por el chat de la llamada.
