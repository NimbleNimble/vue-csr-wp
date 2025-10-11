import HelloComponent from './components/HelloComponent.js';
import PostComponent from './components/PostComponent.js';
import { API_URL, SITE_NAME } from './config.js';

const { createApp } = Vue;
const { createRouter, createWebHistory } = VueRouter;

// Routes
const routes = [
    { path: '/', component: HelloComponent },
    { path: '/posts/:slug', component: PostComponent },
    { path: '/posts/:slug/:id', component: PostComponent },
];

const router = createRouter({
    history: createWebHistory('/lab/front-wp/'),
    routes: routes
});

const app = createApp({
    template: `
        <div>
            <h1>{{ siteName }}</h1>
            <nav>
                <router-link to="/">Home</router-link> | 
                <router-link to="/posts/ola-mundo">Ver Post de Exemplo</router-link>
            </nav>
            <hr>
            <router-view></router-view>
        </div>
    `,
    data() {
        return {
            siteName: SITE_NAME
        };
    }
});

app.use(router);
app.mount('#app');
