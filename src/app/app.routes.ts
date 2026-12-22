import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LessonsComponent } from './pages/lessons/lessons.component';
import { LessonComponent } from './pages/lesson/lesson.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'lecciones', component: LessonsComponent },
  { path: 'lecciones/:id', component: LessonComponent },
  { path: '**', redirectTo: '' },
];
