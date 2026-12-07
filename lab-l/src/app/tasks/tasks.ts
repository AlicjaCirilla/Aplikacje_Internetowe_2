import { Component } from '@angular/core';
import { Task } from "../task";
import {TasksService} from '../tasks';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  tasks: Task[]=[];
  newTask: Task={};
  isProcessing: boolean =false;
  constructor(
    private  tasksService: TasksService,
  ) {
  }

  ngOnInit() {
    this.tasksService.index().subscribe((tasks)=>{
      this.tasks= tasks;
    });
  }

  addTask(){
    if (this.newTask.title === undefined){
      return
    }
    this.isProcessing=true
    this.newTask.completed = false;
    this.newTask.archived= false;

    this.tasks.unshift(this.newTask);

    this.tasksService.post(this.newTask).subscribe((task: Task) => {
      this.newTask = {};
      this.ngOnInit();
    });
    this.isProcessing=false
  }
  handleChange(task: Task){
    this.tasksService.put(task).subscribe({
      error:err =>{
        alert(err);
        this.ngOnInit();
      }
    })
  }
}
