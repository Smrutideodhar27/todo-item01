import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  todoItem: string = '';
  todos: string[] = ['Js', 'css', 'Ts'];
  editIndex: number = -1;

  constructor() {}

  ngOnInit(): void {}

  addTodo() {
    if (!this.todoItem.trim()) return;

    if (this.editIndex === -1) {
      this.todos.push(this.todoItem);
    } else {
      this.todos[this.editIndex] = this.todoItem;
      this.editIndex = -1;
    }

    this.todoItem = '';
  }

  editTodo(index: number) {
    this.todoItem = this.todos[index];
    this.editIndex = index;
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

}
