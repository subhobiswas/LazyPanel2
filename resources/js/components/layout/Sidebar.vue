<template>
    <div class="sidebar-wrapper">
        <!-- Sidebar -->
        <aside class="sidebar" :class="{ collapsed: isCollapsed }">

            <!-- Sidebar Brand (aligned with header brand height) -->
            <div class="sidebar-brand">
                <a href="#" class="sidebar-logo">
                    <div class="sidebar-logo-icon">
                        <i class="fa-solid fa-bolt"></i>
                    </div>
                    <span class="sidebar-logo-text">LazyPanel</span>
                </a>
            </div>

            <!-- Main Section -->
            <div class="sidebar-section-title">Main</div>
            <router-link v-for="item in mainMenu" :key="item.id" :to="item.path" class="sidebar-item"
                :class="{ active: isActive(item.path) }">
                <span class="sidebar-item-icon"><i :class="item.icon"></i></span>
                <span class="sidebar-item-label">{{ item.label }}</span>
            </router-link>

            <!-- Management Section -->
            <div class="sidebar-section-title">Management</div>
            <router-link v-for="item in managementMenu" :key="item.id" :to="item.path" class="sidebar-item"
                :class="{ active: isActive(item.path) }">
                <span class="sidebar-item-icon"><i :class="item.icon"></i></span>
                <span class="sidebar-item-label">{{ item.label }}</span>
            </router-link>

            <!-- Settings Section -->
            <div class="sidebar-section-title">Settings</div>
            <router-link v-for="item in settingsMenu" :key="item.id" :to="item.path" class="sidebar-item"
                :class="{ active: isActive(item.path) }">
                <span class="sidebar-item-icon"><i :class="item.icon"></i></span>
                <span class="sidebar-item-label">{{ item.label }}</span>
            </router-link>
        </aside>

        <!-- Toggle Button (Mobile) -->
        <button class="sidebar-toggle" @click="toggleSidebar">
            <i :class="isCollapsed ? 'fa-solid fa-chevron-right' : 'fa-solid fa-chevron-left'"></i>
        </button>
    </div>
</template>

<script>
export default {
    name: 'Sidebar',
    data() {
        return {
            isCollapsed: false,
            mainMenu: [
                { id: 1, icon: 'fa-solid fa-gauge-high', label: 'Dashboard', path: '/' },
                { id: 2, icon: 'fa-solid fa-folder-open', label: 'Projects', path: '/projects' },
                { id: 3, icon: 'fa-solid fa-chart-line', label: 'Analytics', path: '/analytics' },
            ],
            managementMenu: [
                { id: 4, icon: 'fa-solid fa-users', label: 'Team', path: '/team' },
                { id: 5, icon: 'fa-solid fa-list-check', label: 'Tasks', path: '/tasks' },
                { id: 6, icon: 'fa-solid fa-comments', label: 'Messages', path: '/messages' },
            ],
            settingsMenu: [
                { id: 7, icon: 'fa-solid fa-gear', label: 'Settings', path: '/settings' },
                { id: 8, icon: 'fa-solid fa-palette', label: 'Appearance', path: '/appearance' },
                { id: 9, icon: 'fa-solid fa-right-from-bracket', label: 'Logout', path: '/logout' },
            ]
        };
    },
    methods: {
        toggleSidebar() {
            this.isCollapsed = !this.isCollapsed;
            this.$emit('toggle', this.isCollapsed);
        },
        isActive(path) {
            return this.$route.path === path;
        }
    }
};
</script>

<style scoped>
/* Sidebar styles are in common.css */
</style>
