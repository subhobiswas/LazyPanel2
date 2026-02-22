<template>
    <header class="header">
        <div class="header-wrapper">

            <!-- Hamburger -->
            <button class="header-hamburger" @click="$emit('toggle-sidebar')" title="Toggle Sidebar">
                <i class="fa-solid fa-bars"></i>
            </button>

            <!-- Search Bar -->
            <div class="header-search">
                <i class="fa-solid fa-magnifying-glass search-icon"></i>
                <input type="text" placeholder="Search projects, users..." v-model="searchQuery"
                    @keyup.enter="handleSearch" />
            </div>

            <!-- Header Actions -->
            <div class="header-actions">
                <!-- Notification Bell -->
                <div class="header-icon-btn" @click="toggleNotifications" title="Notifications">
                    <i class="fa-solid fa-bell"></i>
                    <span v-if="notifications.length > 0" class="notification-badge">
                        {{ notifications.length }}
                    </span>
                </div>

                <!-- Settings shortcut -->
                <div class="header-icon-btn" title="Settings">
                    <i class="fa-solid fa-gear"></i>
                </div>

                <!-- User Profile -->
                <div class="header-user" @click="toggleUserMenu">
                    <div class="user-avatar">{{ userInitials }}</div>
                    <div class="user-info">
                        <span class="user-name">{{ userName }}</span>
                        <span class="user-role">Administrator</span>
                    </div>
                    <i class="fa-solid fa-chevron-down user-chevron"></i>
                </div>
            </div>
        </div>
    </header>
</template>

<script>
export default {
    name: 'Header',
    data() {
        return {
            searchQuery: '',
            notifications: [
                { id: 1, message: 'New project created' },
                { id: 2, message: 'Team member joined' },
            ],
            userName: 'John Doe'
        };
    },
    computed: {
        userInitials() {
            return this.userName
                .split(' ')
                .map(n => n[0])
                .join('')
                .toUpperCase();
        }
    },
    methods: {
        handleSearch() {
            this.$emit('search', this.searchQuery);
        },
        toggleNotifications() {
            console.log('Notifications clicked');
        },
        toggleUserMenu() {
            console.log('User menu clicked');
        }
    }
};
</script>

<style scoped>
/* Header styles are in common.css */
</style>
