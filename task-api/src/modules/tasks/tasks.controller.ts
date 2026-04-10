import { Controller, Get, Param } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  @Get()
  findAll() {
    return [
      { id: 1, title: 'Estudar Node' },
      { id: 2, title: 'Criar API' },
    ];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return { id, title: 'Estudar Node' };
  }
}