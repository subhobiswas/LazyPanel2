<template>
    <div class="app-layout" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
        <Sidebar @toggle="onSidebarToggle" ref="sidebar" />

        <div class="main-wrap">
            <Header @toggle-sidebar="onHeaderToggle" />
            <main class="main-content">
                <router-view />
            </main>
        </div>

        <Loader ref="loader" />
    </div>
</template>

<script>
import Header from '../components/layout/Header.vue';
import Sidebar from '../components/layout/Sidebar.vue';
import Loader from '../components/layout/Loader.vue';

export default {
    name: 'AppLayout',
    components: {
        Header,
        Sidebar,
        Loader
    },
    data() {
        return {
            sidebarCollapsed: false
        };
    },

    methods: {
        onSidebarToggle(val) {
            this.sidebarCollapsed = val;
        },
        onHeaderToggle() {
            // forward to sidebar component to change state
            if (this.$refs.sidebar && this.$refs.sidebar.toggleSidebar) {
                this.$refs.sidebar.toggleSidebar();
            }
        },
        showLoader(text) {
            this.$refs.loader.show(text);
        },
        hideLoader() {
            this.$refs.loader.hide();
        }
    }
};
</script>

<style scoped>
.app-layout {
    width: 100%;
    min-height: 100vh;
    display: flex;
}

.main-wrap {
    flex: 1;
    min-width: 0;
}
</style>
