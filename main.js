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
    history: createWebHistory('/'),
    routes: routes
});

const app = createApp({
    template: `
        <div>
            <header>
                <h1>{{ siteName }}</h1>
                <nav>
                    <router-link to="/">Home</router-link> |
                    <router-link to="/posts/servicos">Serviços</router-link> |
                    <router-link to="/posts/sobre">Sobre</router-link> |
                    <router-link to="/posts/blog">Blog</router-link> |
                    <router-link to="/posts/contato">Contato</router-link>
                </nav>
            </header>
            <hr>
            <main>
                <router-view></router-view>
            </main>
            <footer>
                <p>&copy; {{ year }} Nimble. Todos os direitos reservados. | <a href="https://nimblenimble.com" target="_blank">nimblenimble.com</a></p>
            </footer>
        </div>
    `,
    data() {
        return {
            siteName: SITE_NAME,
            year: new Date().getFullYear()
        };
    }
});

app.use(router);
app.mount('#app');
