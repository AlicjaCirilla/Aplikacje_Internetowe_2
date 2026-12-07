import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {Task} from '../task';
import {TasksService} from '../tasks';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCard, MatCardActions, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-archive',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatCardSubtitle, MatCardHeader, MatCard, MatCardActions, MatCardTitle, DatePipe],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive {
  tasks: Task[]=[];
  isProcessing=false
  constructor(
    private  tasksService: TasksService,
  ) {
  }

  ngOnInit() {
    this.tasksService.index(true).subscribe((tasks)=>{
      this.tasks= tasks;
    });
  }

  delete(task: Task){
    if(!confirm('Are you sure?')){
      return;
    }
    this.isProcessing=true
    this.tasksService.delete(task).subscribe(() =>{
      this.ngOnInit()
    })
    this.isProcessing=false
  }
}
