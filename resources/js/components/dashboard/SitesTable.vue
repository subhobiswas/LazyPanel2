<template>
    <div class="bg-white rounded-xl shadow">

        <div class="p-4 border-b font-semibold">
            Recent Sites
        </div>

        <table class="w-full text-sm">

            <thead class="bg-gray-50">
                <tr>
                    <th class="p-3 text-left">Domain</th>
                    <th>Status</th>
                    <th>Container</th>
                    <th>Created</th>
                </tr>
            </thead>

            <tbody>

                <tr v-for="site in sites" :key="site.id" class="border-t">
                    <td class="p-3">{{ site.domain }}</td>
                    <td>
                        <span class="badge running">Running</span>
                    </td>
                    <td>{{ site.container }}</td>
                    <td>2 mins ago</td>
                </tr>

            </tbody>

        </table>

    </div>
</template>

<script>
export default {
    data() {
        return {
            sites: [
                { id: 1, domain: "app1.com", container: "nginx_1" },
                { id: 2, domain: "shop.com", container: "nginx_2" }
            ]
        }
    }
}
</script>

<style scoped>
.badge {
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
}

.running {
    background: #dcfce7;
    color: #166534;
}
</style>
