import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/products/products';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { SingleProductPage } from './pages/single-product-page/single-product-page';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'products',
        component: Product
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'product/:id',
        component: SingleProductPage
    }
];
