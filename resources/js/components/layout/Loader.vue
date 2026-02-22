<template>
    <div class="loader-overlay" :class="{ hidden: !isLoading }">
        <div class="loader-container">
            <div class="loader"></div>
            <p class="loader-text">{{ loadingText }}</p>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Loader',
    data() {
        return {
            isLoading: false,
            loadingText: 'Loading'
        };
    },
    methods: {
        show(text = 'Loading') {
            this.isLoading = true;
            this.loadingText = text;
        },
        hide() {
            this.isLoading = false;
        }
    }
};
</script>

<style scoped>
/* Loader styles are in common.css */
</style>
