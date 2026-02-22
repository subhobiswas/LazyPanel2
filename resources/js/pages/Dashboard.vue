<template>
    <div class="azure-dashboard">
        <!-- Page Header -->
        <div class="page-header">
            <div>
                <h1 class="page-title">Dashboard</h1>
                <p class="page-subtitle">Monitor your resources and system health</p>
            </div>
            <button class="btn-refresh" @click="refreshDashboard" title="Refresh">
                ↻ Refresh
            </button>
        </div>

        <!-- Key Metrics Row -->
        <div class="metrics-row">
            <div class="metric-box" v-for="metric in keyMetrics" :key="metric.id" :class="metric.status">
                <div class="metric-header">
                    <span class="metric-icon"><i :class="metric.icon"></i></span>
                    <span class="metric-title">{{ metric.title }}</span>
                </div>
                <div class="metric-value">{{ metric.value }}</div>
                <div class="metric-change" :class="metric.trend">{{ metric.change }}</div>
            </div>
        </div>

        <!-- Main Grid -->
        <div class="grid-layout">
            <!-- Resources Panel -->
            <div class="panel panel-lg">
                <div class="panel-header">
                    <h2>Resources</h2>
                    <button class="btn-menu">⋯</button>
                </div>
                <div class="resource-table">
                    <div class="resource-table-header">
                        <div class="col-name">Name</div>
                        <div class="col-type">Type</div>
                        <div class="col-status">Status</div>
                        <div class="col-action">Action</div>
                    </div>
                    <div class="resource-row" v-for="resource in resources" :key="resource.id">
                        <div class="col-name">
                            <span class="resource-icon"><i :class="resource.icon"></i></span>
                            {{ resource.name }}
                        </div>
                        <div class="col-type">{{ resource.type }}</div>
                        <div class="col-status">
                            <span class="status-indicator" :class="resource.statusClass"></span>
                            {{ resource.status }}
                        </div>
                        <div class="col-action">
                            <button class="btn-link">View</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Activity Feed -->
            <div class="panel panel-md">
                <div class="panel-header">
                    <h2>Recent Activity</h2>
                    <button class="btn-menu">⋯</button>
                </div>
                <div class="activity-feed">
                    <div class="activity-item" v-for="activity in activities" :key="activity.id" :class="activity.type">
                        <div class="activity-icon"><i :class="activity.icon"></i></div>
                        <div class="activity-body">
                            <p class="activity-text">{{ activity.message }}</p>
                            <span class="activity-time">{{ activity.time }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Performance Section -->
        <div class="panel panel-full">
            <div class="panel-header">
                <h2>Performance Metrics</h2>
                <div class="period-selector">
                    <button v-for="period in periods" :key="period" @click="selectedPeriod = period"
                        :class="{ active: selectedPeriod === period }" class="period-btn">
                        {{ period }}
                    </button>
                </div>
            </div>
            <div class="metrics-grid">
                <div class="metric-chart" v-for="chart in performanceMetrics" :key="chart.id">
                    <div class="chart-title">{{ chart.name }}</div>
                    <div class="chart-value">{{ chart.value }}%</div>
                    <div class="chart-bar">
                        <div class="chart-fill" :style="{ width: chart.value + '%', background: chart.color }"></div>
                    </div>
                    <div class="chart-label">{{ chart.label }}</div>
                </div>
            </div>
        </div>

        <!-- Action Button -->
        <div class="action-footer">
            <button class="btn-primary" @click="testLoaderFunction">Test Loader</button>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Dashboard',
    data() {
        return {
            selectedPeriod: '24h',
            periods: ['24h', '7d', '30d'],
            keyMetrics: [
                { id: 1, icon: 'fa-solid fa-chart-pie', title: 'Total Resources', value: '248', change: '+5 today', status: 'status-normal', trend: 'up' },
                { id: 2, icon: 'fa-regular fa-square-check', title: 'Healthy', value: '242', change: '+2.4%', status: 'status-success', trend: 'up' },
                { id: 3, icon: 'fa-solid fa-triangle-exclamation', title: 'Warnings', value: '5', change: '-1', status: 'status-warning', trend: 'down' },
                { id: 4, icon: 'fa-solid fa-circle-xmark', title: 'Critical', value: '1', change: 'No change', status: 'status-critical', trend: 'stable' },
            ],
            resources: [
                { id: 1, icon: 'fa-solid fa-server', name: 'VM-Production', type: 'Virtual Machine', status: 'Running', statusClass: 'status-running' },
                { id: 2, icon: 'fa-solid fa-hard-drive', name: 'StorageAccount', type: 'Storage', status: 'Active', statusClass: 'status-running' },
                { id: 3, icon: 'fa-solid fa-database', name: 'SQLDatabase', type: 'Database', status: 'Online', statusClass: 'status-running' },
                { id: 4, icon: 'fa-solid fa-shield-halved', name: 'KeyVault-Prod', type: 'Key Vault', status: 'Active', statusClass: 'status-running' },
            ],
            activities: [
                { id: 1, type: 'success', icon: 'fa-solid fa-circle-check', message: 'VM deployment completed successfully', time: '2 hours ago' },
                { id: 2, type: 'info', icon: 'fa-solid fa-rotate', message: 'Database backup initiated', time: '4 hours ago' },
                { id: 3, type: 'warning', icon: 'fa-solid fa-triangle-exclamation', message: 'CPU usage exceeded 80%', time: '6 hours ago' },
                { id: 4, type: 'success', icon: 'fa-solid fa-shield-halved', message: 'Security patch applied', time: '1 day ago' },
            ],
            performanceMetrics: [
                { id: 1, name: 'CPU Usage', value: 62, label: 'Moderate', color: '#0078d4' },
                { id: 2, name: 'Memory', value: 45, label: 'Healthy', color: '#107c10' },
                { id: 3, name: 'Disk Space', value: 78, label: 'High', color: '#ffb900' },
                { id: 4, name: 'Network', value: 34, label: 'Low', color: '#0078d4' },
            ]
        };
    },
    methods: {
        testLoaderFunction() {
            const loader = this.$root.$refs.loader;
            if (loader) {
                loader.show('Syncing data...');
                setTimeout(() => {
                    loader.hide();
                }, 2500);
            }
        },
        refreshDashboard() {
            this.testLoaderFunction();
        }
    }
};
</script>

<style scoped>
/* Dashboard Container */
.azure-dashboard {
    width: 100%;
    padding: 2rem;
    background: var(--bg-light);
    min-height: 100vh;
}

/* Page Header Section */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    gap: 2rem;
}

.page-.stat-icon {
    font-size: 1.25rem;
    color: var(--text-secondary);
}

.stat-icon.status-success {
    color: var(--success);
}

.page-title {
    font-size: 2.4rem;
    font-weight: 700;
    margin: 0;
    letter-spacing: -1.2px;
    background: linear-gradient(135deg, var(--text-primary, #1a1a2e) 0%, var(--primary-blue, #0078d4) 150%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeInUp 0.5s ease-out backwards;
}

.page-subtitle {
    font-size: 0.95rem;
    color: var(--text-secondary);
    margin: 0.5rem 0 0 0;
    animation: fadeInUp 0.5s ease-out backwards;
    animation-delay: 0.1s;
}

.btn-refresh {
    background: white;
    border: 1px solid var(--border-color);
    padding: 0.65rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    color: var(--text-primary);
    font-weight: 500;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.btn-refresh:hover {
    background: var(--light-bg);
    border-color: var(--primary-blue);
    color: var(--primary-blue);
}

/* Metrics Row - KPI Cards */
.metrics-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.metric-box {
    background: white;
    border: 1px solid var(--border-color, #f3f2f1);
    border-radius: 12px;
    padding: 1.5rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
    animation: fadeInUp 0.6s ease-out backwards;
}

/* Stagger metric box animations */
.metric-box:nth-child(1) {
    animation-delay: 0.1s;
}

.metric-box:nth-child(2) {
    animation-delay: 0.2s;
}

.metric-box:nth-child(3) {
    animation-delay: 0.3s;
}

.metric-box:nth-child(4) {
    animation-delay: 0.4s;
}

.metric-box::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--primary-blue, #0078d4);
    opacity: 0.8;
    transition: height 0.3s ease, opacity 0.3s ease;
}

.metric-box:hover {
    border-color: var(--primary-blue, #0078d4);
    box-shadow: 0 8px 24px rgba(0, 120, 212, 0.12);
    transform: translateY(-4px);
}

.metric-box:hover::before {
    height: 6px;
    opacity: 1;
}

.metric-box.status-success::before {
    background: var(--success-green);
}

.metric-box.status-warning::before {
    background: var(--warning-amber);
}

.metric-box.status-critical::before {
    background: var(--danger-red);
}

.metric-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, rgba(0, 120, 212, 0.1) 0%, rgba(108, 99, 255, 0.1) 100%);
    color: var(--primary-blue, #0078d4);
    font-size: 1.25rem;
    margin-bottom: 1rem;
    transition: all 0.3s ease;
}

.metric-box:hover .metric-icon {
    transform: scale(1.1) rotate(5deg);
    background: linear-gradient(135deg, var(--primary-blue, #0078d4) 0%, #6c63ff 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(0, 120, 212, 0.3);
}

.metric-box.status-success .metric-icon {
    color: var(--success-green, #107c10);
    background: rgba(16, 124, 16, 0.1);
}

.metric-box.status-success:hover .metric-icon {
    background: linear-gradient(135deg, #107c10 0%, #2ecc71 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(16, 124, 16, 0.3);
}

.metric-box.status-warning .metric-icon {
    color: var(--warning-amber, #ffb900);
    background: rgba(255, 185, 0, 0.1);
}

.metric-box.status-warning:hover .metric-icon {
    background: linear-gradient(135deg, #ffb900 0%, #f39c12 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(255, 185, 0, 0.3);
}

.metric-box.status-critical .metric-icon {
    color: var(--danger-red, #d13438);
    background: rgba(209, 52, 56, 0.1);
}

.metric-box.status-critical:hover .metric-icon {
    background: linear-gradient(135deg, #d13438 0%, #e74c3c 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(209, 52, 56, 0.3);
}

.metric-label {
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.metric-value {
    font-size: 2.2rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    letter-spacing: -1px;
}

.metric-change {
    font-size: 0.85rem;
    font-weight: 500;
}

.metric-change.positive {
    color: var(--success-green);
}

.metric-change.negative {
    color: var(--danger-red);
}

.metric-change.neutral {
    color: var(--text-secondary);
}

/* Grid Layout - Two Column Layout */
.grid-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-bottom: 2rem;
}

/* Panel Styles */
.panel {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-color, #f3f2f1);
    border-radius: 12px;
    overflow: hidden;
    transition: box-shadow 0.3s ease, border-color 0.3s ease;
    box-shadow: 0 2px 14px rgba(0, 0, 0, 0.04);
    animation: fadeInUp 0.7s ease-out backwards;
}

/* Stagger panel animations */
.panel-lg {
    animation-delay: 0.4s;
}

.panel-md {
    animation-delay: 0.5s;
}

.panel-full {
    animation-delay: 0.6s;
}

.panel:hover {
    border-color: rgba(0, 120, 212, 0.2);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid var(--border-color, #f3f2f1);
    background: rgba(248, 249, 250, 0.5);
}

.panel-header h2 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-primary);
    letter-spacing: -0.3px;
}

.panel-action {
    background: transparent;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    color: var(--text-secondary);
    padding: 0.25rem 0.5rem;
    transition: all 0.2s ease;
}

.panel-action:hover {
    color: var(--text-primary);
}

.panel-lg {
    grid-column: 1 / -1;
}

.panel-md {
    grid-column: span 1;
}

/* Resource Table */
.resource-table {
    padding: 0;
}

.resource-table-header {
    display: grid;
    grid-template-columns: 1fr 120px 80px;
    gap: 1rem;
    padding: 1rem 1.5rem;
    background: rgba(248, 249, 250, 0.5);
    border-bottom: 1px solid var(--border-color, #f3f2f1);
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.8px;
}

.resource-row {
    display: grid;
    grid-template-columns: 1fr 120px 80px;
    gap: 1rem;
    padding: 1.2rem 1.5rem;
    border-bottom: 1px solid var(--border-color, #f3f2f1);
    align-items: center;
    transition: all 0.2s ease;
}

.resource-row:last-child {
    border-bottom: none;
}

.resource-row:hover {
    background: rgba(0, 120, 212, 0.02);
    transform: translateX(4px);
}

.col-name {
    font-weight: 500;
    color: var(--text-primary);
}

.col-type {
    font-size: 0.9rem;
    color: var(--text-secondary);
}

.col-status {
    text-align: center;
}

.status-indicator {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.75rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
}

.status-indicator::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
}

.status-indicator.healthy {
    background: rgba(16, 124, 16, 0.1);
    color: var(--success-green);
}

.status-indicator.healthy::before {
    background: var(--success-green);
}

.status-indicator.warning {
    background: rgba(255, 185, 0, 0.1);
    color: var(--warning-amber);
}

.status-indicator.warning::before {
    background: var(--warning-amber);
}

.status-indicator.critical {
    background: rgba(209, 52, 56, 0.1);
    color: var(--danger-red);
}

.status-indicator.critical::before {
    background: var(--danger-red);
}

.col-action {
    text-align: center;
}

.btn-menu {
    background: transparent;
    border: 1px solid var(--border-color);
    padding: 0.4rem 0.6rem;
    border-radius: 4px;
    cursor: pointer;
    color: var(--text-secondary);
    font-size: 1rem;
    transition: all 0.2s ease;
}

.btn-menu:hover {
    border-color: var(--primary-blue);
    color: var(--primary-blue);
}

/* Activity Feed */
.activity-feed {
    padding: 1.5rem;
}

.activity-item {
    display: flex;
    gap: 1.2rem;
    margin-bottom: 1.5rem;
    position: relative;
    padding: 0.5rem;
    border-radius: 8px;
    transition: background 0.2s ease;
}

.activity-item:hover {
    background: rgba(243, 242, 241, 0.5);
}

.activity-item:last-child {
    margin-bottom: 0;
}

.activity-icon {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--light-bg);
    color: var(--primary-blue, #0078d4);
    flex-shrink: 0;
    margin-top: 0.1rem;
    font-size: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.activity-item.success .activity-icon {
    color: var(--success-green);
    background: rgba(16, 124, 16, 0.1);
}

.activity-item.warning .activity-icon {
    color: var(--warning-amber);
    background: rgba(255, 185, 0, 0.1);
}

.activity-item.info .activity-icon {
    color: var(--primary-blue);
    background: rgba(0, 120, 212, 0.1);
}

.activity-content {
    flex: 1;
    min-width: 0;
}

.activity-message {
    margin: 0;
    font-size: 0.95rem;
    color: var(--text-primary);
    font-weight: 500;
    line-height: 1.4;
}

.activity-timestamp {
    margin: 0.25rem 0 0 0;
    font-size: 0.8rem;
    color: var(--text-secondary);
}

/* Metrics Grid - Performance Charts */
.metrics-grid {
    padding: 1.5rem;
}

.metric-chart {
    margin-bottom: 1.5rem;
}

.metric-chart:last-child {
    margin-bottom: 0;
}

.chart-label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.8rem;
    font-size: 0.9rem;
    color: var(--text-primary);
    font-weight: 500;
}

.chart-value {
    color: var(--primary-blue);
    font-weight: 600;
}

.progress-bar {
    height: 6px;
    background: var(--border-color);
    border-radius: 3px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-blue) 0%, var(--accent-teal) 100%);
    border-radius: 3px;
    transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Buttons */
.btn-primary {
    background: linear-gradient(135deg, var(--primary-blue, #0078d4) 0%, rgba(108, 99, 255, 0.9) 100%);
    color: white;
    border: none;
    padding: 0.75rem 1.75rem;
    border-radius: 8px;
    font-weight: 600;
    letter-spacing: 0.5px;
    cursor: pointer;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 120, 212, 0.2);
}

.btn-primary:hover {
    background: linear-gradient(135deg, #005a9e 0%, #5a52d5 100%);
    box-shadow: 0 6px 16px rgba(0, 120, 212, 0.35);
    transform: translateY(-2px);
}

.btn-primary:active {
    transform: translateY(1px);
    box-shadow: 0 2px 8px rgba(0, 120, 212, 0.2);
}

.period-btn {
    background: transparent;
    border: 1px solid var(--border-color);
    padding: 0.4rem 0.8rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
    color: var(--text-secondary);
    font-weight: 500;
    transition: all 0.2s ease;
    margin-right: 0.5rem;
}

.period-btn.active {
    background: var(--primary-blue);
    color: white;
    border-color: var(--primary-blue);
}

.period-btn:hover {
    border-color: var(--primary-blue);
    color: var(--primary-blue);
}

.btn-link {
    background: transparent;
    border: none;
    color: var(--primary-blue);
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0;
    transition: color 0.2s ease;
}

.btn-link:hover {
    color: var(--primary-dark);
    text-decoration: underline;
}

/* Animations Frame */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Action Footer */
.action-footer {
    padding: 1.5rem;
    border-top: 1px solid var(--border-color);
    background: var(--light-bg);
    display: flex;
    gap: 1rem;
    justify-content: flex-start;
}

.action-footer .btn-primary {
    margin: 0;
}

/* Responsive Design */
@media (max-width: 1024px) {
    .grid-layout {
        grid-template-columns: 1fr;
    }

    .panel-lg {
        grid-column: 1;
    }

    .metrics-row {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .azure-dashboard {
        padding: 1rem;
    }

    .page-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
    }

    .page-title {
        font-size: 1.8rem;
    }

    .btn-refresh {
        width: 100%;
        text-align: center;
    }

    .metrics-row {
        grid-template-columns: 1fr;
    }

    .grid-layout {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .resource-table-header,
    .resource-row {
        grid-template-columns: 1fr 60px;
        gap: 0.5rem;
    }

    .col-type {
        display: none;
    }

    .col-status {
        text-align: left;
    }

    .col-action {
        text-align: left;
    }
}

@media (max-width: 480px) {
    .azure-dashboard {
        padding: 0.75rem;
    }

    .page-title {
        font-size: 1.5rem;
    }

    .page-subtitle {
        font-size: 0.85rem;
    }

    .metrics-row {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .metric-value {
        font-size: 1.5rem;
    }

    .metric-label {
        font-size: 0.75rem;
    }

    .resource-table-header {
        display: none;
    }

    .resource-row {
        grid-template-columns: 1fr;
        gap: 0.75rem;
        padding: 1rem;
    }

    .col-name {
        font-size: 0.95rem;
        font-weight: 600;
    }

    .col-type,
    .col-status,
    .col-action {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.85rem;
    }

    .col-type::before {
        content: 'Type: ';
        font-weight: 600;
        color: var(--text-secondary);
    }

    .col-status::before {
        content: 'Status: ';
        font-weight: 600;
        color: var(--text-secondary);
    }

    .activity-feed {
        padding: 1rem;
    }

    .activity-item {
        margin-bottom: 1rem;
    }

    .metrics-grid {
        padding: 1rem;
    }

    .action-footer {
        flex-direction: column;
    }

    .action-footer .btn-primary {
        width: 100%;
    }
}
</style>
