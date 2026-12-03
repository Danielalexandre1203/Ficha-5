# Ficha 5 · Cartas novas

App React (`client/`) que lista cartas e acrescenta novas com um formulário. O server Express (`server.js`) guarda as cartas no ficheiro `cartas.json`.

## Como correr

```bash
# na pasta do server (raiz do repo)
npm install
node --watch server.js     # http://localhost:3000

# noutro terminal
cd client
npm install
npm run dev                # http://localhost:5173
```

## API

Base: `http://localhost:3000`. Os bodies são JSON (`Content-Type: application/json`).

| Método | URL | Recebe | Responde |
|---|---|---|---|
| `GET` | `/api/cartas` | nada | **200** · array com todas as cartas `[{ id, name, type, attack }, …]` |
| `POST` | `/api/cartas` | body `{ name, type, attack }` | **201** · a carta criada, com `id` (fica gravada no `cartas.json`)<br>**400** · `{ error }` se faltar `name` ou `type` (a carta não é guardada) |
| `DELETE` | `/api/cartas/:id` | o `id` da carta no URL | **204** · sem body, a carta foi apagada do `cartas.json`<br>**404** · `{ error }` se não existir carta com esse `id` |
| `OPTIONS` | `/api/cartas` | preflight do browser | **204** · cabeçalhos CORS (respondido pelo pacote `cors`) |
| `GET` | `/cartas` | nada | **200** · página HTML com a lista das cartas |

## Pergunta 3

O primeiro request é um `OPTIONS` (o *preflight*), e quem o manda é o próprio browser, não o nosso código: como o POST vai de `localhost:5173` para outra origem (`localhost:3000`) e leva `Content-Type: application/json`, o browser pergunta primeiro ao server se aceita esse pedido. Antes do pacote `cors`, o server não tinha rota para o `OPTIONS` nem devolvia os cabeçalhos `Access-Control-Allow-Methods/Headers` (o `res.set` só punha o `Allow-Origin`), por isso o preflight falhava e o browser nunca chegava a mandar o POST. Como o POST não chegava ao server, a rota não corria e o `console.log` não aparecia no terminal.

## Pergunta 4

1. **Só `setCards`**: a carta vivia só no estado do React, na memória do browser. Um F5 apagava-a (o server nunca soube dela).
2. **POST sem ficheiro**: a carta vivia no array `cards` na memória do processo Node. Sobrevivia ao F5 (o GET voltava a trazê-la), mas reiniciar o server apagava-a.
3. **POST com `cartas.json`**: a carta vive no disco, no ficheiro. Sobrevive ao F5 e ao reinício do server; só desaparece se for apagada (DELETE) ou se alguém mexer no ficheiro.

## Extra: porque é que o botão fica desligado no POST e não no GET?

Um GET só lê: repeti-lo não muda nada no server. Um POST cria uma carta de cada vez que é enviado, por isso um duplo clique enquanto o primeiro pedido ainda não voltou criava cartas repetidas. Desligar o botão evita isso.
