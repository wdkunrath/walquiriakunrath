import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { APP_PATH, APP_PATH_LAYOUT } from './app-routing';
import { LayoutPublicComponent } from './layout/layout-public/layout-public.component';
import { HomeComponent } from './pages/public/pages/home/home.component';

const routes: Routes = [
    { path: '', redirectTo: `${APP_PATH_LAYOUT.LAYOUT_PUBLIC}/${APP_PATH.HOME}`, pathMatch: 'full' },
    {
        path: APP_PATH_LAYOUT.LAYOUT_PUBLIC,
        component: LayoutPublicComponent,
        children: [
            { path: '', redirectTo: APP_PATH.HOME, pathMatch: 'full' },
            {
                path: APP_PATH.HOME,
                component: HomeComponent
            }
        ]
    }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
