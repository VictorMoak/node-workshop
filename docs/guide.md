## Apostila da Oficina: Backend na Prática

**Construindo uma API com Node.js, NestJS e MongoDB**

**Duração:** 3 horas

---

## 1. Introdução – O que é Backend?

No desenvolvimento de aplicações web, o sistema geralmente é dividido em duas partes:

- **Frontend**
  - Interface visual  
  - Interação com o usuário  
  - Executa no navegador

- **Backend**
  - Processamento de regras de negócio  
  - Comunicação com banco de dados  
  - Autenticação e segurança  
  - Exposição de APIs que o frontend consome

Nesta oficina iremos desenvolver uma **API backend completa**.

---

## 2. O que é uma API?

- **API** significa *Application Programming Interface*.
- Uma API permite que diferentes sistemas se comuniquem entre si.

**Exemplo**

Um aplicativo mobile pode enviar uma requisição:

```http
GET /users
```

E o backend responde:

```json
[
  { "id": 1, "name": "Maria" },
  { "id": 2, "name": "João" }
]
```

Hoje, a maioria das aplicações utiliza **APIs REST**.

---

## 3. O que é Node.js?

**Node.js** é um ambiente de execução que permite rodar JavaScript no servidor.

**Principais características:**

- Assíncrono  
- Event-driven (orientado a eventos)  
- Alto desempenho  
- Grande ecossistema de bibliotecas (NPM)

---

## 4. O que é NestJS?

**NestJS** é um framework para Node.js inspirado em arquiteturas modernas.

Ele utiliza:

- TypeScript  
- Injeção de dependência  
- Arquitetura modular  
- Padrões similares ao Angular

**Benefícios:**

- Código organizado  
- Escalabilidade  
- Estrutura profissional de backend

---

## 5. O que é MongoDB?

**MongoDB** é um banco de dados NoSQL orientado a documentos.

- Os dados são armazenados em formato JSON-like (BSON).

**Exemplo de documento:**

```json
{
  "title": "Estudar NestJS",
  "description": "Criar primeira API",
  "completed": false
}
```

---

## 6. Ferramentas utilizadas

Durante a oficina utilizaremos:

- Node.js  
- NestJS  
- MongoDB  
- Mongoose  
- Insomnia ou Postman

---

## 7. Preparando o ambiente – Instalando Node.js

Verifique se já está instalado:

```bash
node -v
npm -v
```

Caso não esteja instalado, baixe em:

- `https://nodejs.org`

**Recomendado:** versão LTS.

---

## 8. Instalando Nest CLI

O Nest possui uma ferramenta de linha de comando para gerar projetos.

**Instalação:**

```bash
npm install -g @nestjs/cli
```

**Verificação:**

```bash
nest --version
```

---

## 9. Instalando MongoDB

Você pode usar duas opções:

- **Opção 1 (recomendado para oficina):** MongoDB Atlas (na nuvem)  
- **Opção 2:** MongoDB local

**Verificar instalação (MongoDB local):**

```bash
mongod --version
```

---

## 10. Criando o projeto

Vamos criar nossa API.

**Execute:**

```bash
nest new task-api
```

**Selecione o gerenciador de pacotes:**

- `npm`

**Entre na pasta do projeto:**

```bash
cd task-api
```

**Executar aplicação:**

```bash
npm run start:dev
```

Abra no navegador:

- `http://localhost:3000`

Se aparecer a mensagem **Hello World**, o projeto está funcionando.

---

## 11. Estrutura do projeto NestJS

A estrutura inicial será semelhante a:

```text
src
 ├ app.controller.ts
 ├ app.module.ts
 ├ app.service.ts
 └ main.ts
```

**Arquivos principais:**

- `main.ts`: ponto de entrada da aplicação.  
- `app.module.ts`: módulo principal que conecta todos os módulos.

---

## 12. Arquitetura recomendada

Para organizar melhor o projeto, utilizaremos algo como:

```text
src
 ├ modules
 ├ database
 └ common
```

Cada funcionalidade ficará dentro de um **módulo**.

---

## 13. Criando o módulo de tarefas

Nossa API será um **gerenciador de tarefas**.

Crie o módulo:

```bash
nest g module modules/tasks
```

---

## 14. Criando o controller

**Controllers** são responsáveis por receber requisições HTTP.

Gerar controller:

```bash
nest g controller modules/tasks
```

---

## 15. Criando o service

**Services** são responsáveis pela lógica de negócio.

Gerar service:

```bash
nest g service modules/tasks
```

**Estrutura gerada:**

```text
modules
  tasks
    tasks.module.ts
    tasks.controller.ts
    tasks.service.ts
```

---

## 16. Criando a primeira rota

Abra o arquivo:

- `tasks.controller.ts`

**Exemplo:**

```ts
import { Controller, Get } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  @Get()
  findAll() {
    return [
      { id: 1, title: 'Estudar Node' },
      { id: 2, title: 'Criar API' },
    ];
  }
}
```

Teste no navegador:

- `http://localhost:3000/tasks`

---

## 17. Instalando Mongoose

**Mongoose** é uma biblioteca que facilita trabalhar com o MongoDB.

Instalação:

```bash
npm install @nestjs/mongoose mongoose
```

---

## 18. Conectando ao MongoDB

Abra:

- `app.module.ts`

Adicione:

```ts
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/tasks-db'),
  ],
})
export class AppModule {}
```

Isso conecta o NestJS ao banco.

---

## 19. Criando o Schema

Criar pasta:

```text
modules/tasks/schemas
```

Arquivo:

- `task.schema.ts`

**Código:**

```ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema()
export class Task {
  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop({ default: false })
  completed: boolean;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
```

---

## 20. Registrando o schema

Abra:

- `tasks.module.ts`

Adicione:

```ts
import { MongooseModule } from '@nestjs/mongoose';
import { Task, TaskSchema } from './schemas/task.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Task.name, schema: TaskSchema },
    ]),
  ],
})
export class TasksModule {}
```

---

## 21. Criando o Service

Abra:

- `tasks.service.ts`

Injete o `Model`:

```ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from './schemas/task.schema';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
  ) {}
}
```

---

## 22. Criando tarefa (Create)

No service:

```ts
async create(data: any) {
  return this.taskModel.create(data);
}
```

No controller:

```ts
@Post()
create(@Body() data: any) {
  return this.tasksService.create(data);
}
```

---

## 23. Listando tarefas (Read – findAll)

Service:

```ts
async findAll() {
  return this.taskModel.find();
}
```

Controller:

```ts
@Get()
findAll() {
  return this.tasksService.findAll();
}
```

---

## 24. Buscar por ID (Read – findOne)

Service:

```ts
async findOne(id: string) {
  return this.taskModel.findById(id);
}
```

Controller:

```ts
@Get(':id')
findOne(@Param('id') id: string) {
  return this.tasksService.findOne(id);
}
```

---

## 25. Atualizar tarefa (Update)

Service:

```ts
async update(id: string, data: any) {
  return this.taskModel.findByIdAndUpdate(id, data, { new: true });
}
```

Controller:

```ts
@Patch(':id')
update(@Param('id') id: string, @Body() data: any) {
  return this.tasksService.update(id, data);
}
```

---

## 26. Deletar tarefa (Delete)

Service:

```ts
async remove(id: string) {
  return this.taskModel.findByIdAndDelete(id);
}
```

Controller:

```ts
@Delete(':id')
remove(@Param('id') id: string) {
  return this.tasksService.remove(id);
}
```

---

## 27. Testando a API

Utilize **Insomnia** ou **Postman**.

### Criar tarefa

- **Método:** `POST`  
- **Endpoint:** `/tasks`  
- **Body (JSON):**

```json
{
  "title": "Estudar NestJS",
  "description": "Criar API"
}
```

### Listar tarefas

- **Método:** `GET`  
- **Endpoint:** `/tasks`

### Buscar tarefa

- **Método:** `GET`  
- **Endpoint:** `/tasks/{id}`

### Atualizar tarefa

- **Método:** `PATCH`  
- **Endpoint:** `/tasks/{id}`

### Deletar tarefa

- **Método:** `DELETE`  
- **Endpoint:** `/tasks/{id}`

---

## 28. Melhorias recomendadas

Em projetos reais devemos utilizar:

- **DTO (Data Transfer Object)**
  - Define a estrutura dos dados que entram/saem da API.

- **Validação**
  - Bibliotecas recomendadas:
    - `class-validator`
    - `class-transformer`

---

## 29. Estrutura final do projeto

```text
src
 ├ modules
 │   └ tasks
 │       ├ dto
 │       ├ schemas
 │       ├ tasks.controller.ts
 │       ├ tasks.service.ts
 │       └ tasks.module.ts
 │
 ├ app.module.ts
 └ main.ts
```

---

## 30. Desafios para praticar

### Desafio 1

Adicionar campo `priority` na tarefa com possíveis valores:

- `low`  
- `medium`  
- `high`

### Desafio 2

Criar endpoint:

```http
GET /tasks/completed
```

### Desafio 3

Criar autenticação com **JWT** para proteger as rotas.

---

## 31. Conclusão

Nesta oficina você aprendeu:

- O que é backend  
- Como criar uma API com NestJS  
- Como conectar com MongoDB  
- Como criar um CRUD completo  
- Como testar endpoints com ferramentas como Insomnia/Postman

Esse é o primeiro passo para desenvolver **APIs profissionais**.
