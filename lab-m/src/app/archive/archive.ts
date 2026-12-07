import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {Task} from '../task';
import {TasksService} from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [RouterLink],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive {
  tasks: Task[]=[];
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
    this.tasksService.delete(task).subscribe(() =>{
      this.ngOnInit()
    })
  }
}
