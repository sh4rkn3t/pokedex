// este archivo define las rutas de la aplicación
import { Routes } from '@angular/router';
import { List } from './list/list';

export const routes: Routes = [
    // Al ingresar a la raiz se muestra el componente list
    {
        path: '', 
        component: List
    },
    // Cualquier otra ruta redirige a la raiz
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full',
    }

];
