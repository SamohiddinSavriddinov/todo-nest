import { BadRequestException, Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  private todos = [
    { id: 1, title: "Kitob oqish", completed: false },
    { id: 2, title: "Dars qilish", completed: false },
  ];

  getTodos() {
    return {
      success: true,
      data: this.todos,
    };
  }

  createTodo(data: { title: string }) {
    if (!data || typeof data.title !== "string") {
      throw new BadRequestException("Title is required");
    }

    if (data.title.trim().length === 0) {
      throw new BadRequestException("Title is required");
    }

    let id = 1;

    if (this.todos.length > 0) {
      id = this.todos[this.todos.length - 1].id + 1;
    }

    const newTodo = {
      id: id,
      title: data.title.trim(),
      completed: false,
    };

    this.todos.push(newTodo);

    return {
      success: true,
      message: "Todo added",
      data: newTodo,
    };
  }
}
