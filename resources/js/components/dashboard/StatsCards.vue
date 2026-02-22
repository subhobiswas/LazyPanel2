<template>
    <div class="grid grid-cols-4 gap-6">

        <div class="card">
            <h3>Total Sites</h3>
            <p>12</p>
        </div>

        <div class="card">
            <h3>Running Containers</h3>
            <p>10</p>
        </div>

        <div class="card">
            <h3>Server Load</h3>
            <p>35%</p>
        </div>

        <div class="card">
            <h3>Disk Usage</h3>
            <p>120 GB</p>
        </div>

    </div>
</template>

<style scoped>
.card {
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.card h3 {
    font-size: 14px;
    color: gray;
}

.card p {
    font-size: 24px;
    font-weight: bold;
    margin-top: 6px;
}
</style>
