# Nevoeiro — desafio de Fernando Pessoa

Jogo de escolha múltipla em português, com 15 perguntas sobre Fernando Pessoa e o poema «Nevoeiro». A classificação é partilhada por todos os jogadores que acedem ao mesmo servidor.

## Executar

Requer Node.js 18 ou superior. Não são necessárias dependências externas.

```powershell
node server.js
```

Abre [http://localhost:3000](http://localhost:3000). Para testar o modo online com outros dispositivos na mesma rede, usa o endereço IP local do computador e permite ligações à porta `3000` na firewall.

## Publicar online

Publica esta pasta num serviço que execute aplicações Node.js e configure armazenamento persistente para a pasta `data/`. O servidor usa a variável de ambiente `PORT` quando disponibilizada pela plataforma. O ficheiro `data/leaderboard.json` guarda os resultados; armazenamento efémero pode apagar a classificação ao reiniciar a aplicação.

> A classificação valida o formato dos resultados, mas os pontos são recebidos do navegador e não constituem uma prova contra batota.
