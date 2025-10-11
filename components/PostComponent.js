
import { API_URL, SITE_NAME } from '../config.js'; // Importa as variáveis
// 
export default {
    template: `
        <div>
            <h2>Loading Post...</h2>
            <h3>{{ postTitle }}</h3>
            <div v-html="postContent"></div>
        </div>
    `,
    data() {
        return {
            postTitle: '',
            postContent: '',
        };
    },
    mounted() {
        const slug = this.$route.params.slug;
        const apiURL = `${API_URL}/posts?slug=${slug}`;

        fetch(apiURL)
            .then(response => response.json())
            .then(posts => {
                const post = posts[0];
                if (post) {
                    this.postTitle = post.title.rendered;
                    this.postContent = post.content.rendered;
                } else {
                    this.postTitle = 'Post não encontrado';
                    this.postContent = '';
                }
            })
            .catch(error => {
                console.error('Erro ao buscar post:', error);
                this.postTitle = 'Erro ao carregar o post';
            });
    }
};