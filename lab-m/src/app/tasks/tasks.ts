import { Component } from '@angular/core';
import { Task } from "../task";
import {TasksService} from '../tasks';
import {FormsModule} from '@angular/forms';
import {forkJoin, Observable} from 'rxjs';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatFormField, MatHint, MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatCard, MatCardActions, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {DatePipe} from '@angular/common';
@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule, MatButtonModule, MatCheckboxModule, MatFormField, MatInput, MatHint, MatLabel, MatDatepickerModule, MatSuffix, MatCard, MatCardTitle, MatCardHeader, MatCardSubtitle, MatCardActions, DatePipe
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
    this.isProcessing = true;

    this.tasksService.put(task).subscribe({
      next: (updatedTask: Task) => {
        if (updatedTask && updatedTask.id !== undefined) {
          this.tasks = this.tasks.map((t) =>
            t.id === updatedTask.id ? updatedTask : t
          );
        }
        this.isProcessing = false;
      },
      error: (err) => {
        alert(err);
        this.ngOnInit();
        this.isProcessing = false;
      },
    });
  }

  archiveCompleted(){
    this.isProcessing=true
    const observables: Observable<any>[]=[];
    for (const task of this.tasks){
      if(!task.completed){
        continue;
      }
      task.archived=true;
      observables.push(this.tasksService.put(task));
    }
    forkJoin(observables).subscribe(() =>{
      this.ngOnInit()
    })
    this.isProcessing=false
  }
}
