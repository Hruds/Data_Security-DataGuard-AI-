const fs = require('fs');
const path = require('path');

// Simulated threshold for anomaly detection (data volume in MB)
const DATA_VOLUME_THRESHOLD = 100;

function analyzeLogs() {
    const logsPath = path.join(__dirname, 'data', 'logs.json');
    const rawData = fs.readFileSync(logsPath);
    const logs = JSON.parse(rawData);

    let totalAlerts = 0;
    let highRiskCount = 0;
    const insights = [];
    const recommendations = new Set();
    const processedLogs = [];

    logs.forEach(log => {
        let riskScore = 'Low';
        let alertMessage = null;

        const hour = new Date(log.timestamp).getUTCHours();

        // 1. Detect unusual data volume (Anomaly Detection)
        if (log.data_volume_mb > DATA_VOLUME_THRESHOLD) {
            riskScore = 'High';
            alertMessage = `Massive download detected: ${log.data_volume_mb}MB`;
            totalAlerts++;
            highRiskCount++;
            recommendations.add("Implement strict rate limiting on file downloads.");
            recommendations.add("Enable Two-Factor Authentication (2FA) for high-volume users.");
        }

        // 2. Detect Off-hours Access
        if (hour < 6 || hour > 22) {
            riskScore = riskScore === 'High' ? 'High' : 'Medium';
            alertMessage = alertMessage ? `${alertMessage} | Off-hours access` : 'Off-hours access detected';
            totalAlerts++;
            recommendations.add("Review off-hours access policies.");
        }

        // 3. Detect Suspicious Actions
        if (log.action === 'DELETE' || log.action === 'LOGIN_FAILED') {
            riskScore = log.action === 'DELETE' ? 'High' : 'Medium';
            alertMessage = alertMessage ? `${alertMessage} | Suspicious Action: ${log.action}` : `Suspicious Action: ${log.action}`;
            totalAlerts++;
            if (log.action === 'DELETE') {
                highRiskCount++;
                recommendations.add("Restrict DELETE permissions for intern and non-admin accounts.");
            }
        }

        processedLogs.push({
            ...log,
            riskScore,
            alertMessage
        });

        if (alertMessage) {
            insights.push({
                user: log.user,
                action: log.action,
                riskScore,
                message: alertMessage,
                timestamp: log.timestamp
            });
        }
    });

    // Calculate System Threat Level (0 - 100)
    let threatLevel = Math.min(100, (totalAlerts * 5) + (highRiskCount * 15));
    let systemStatus = threatLevel > 70 ? 'CRITICAL' : threatLevel > 30 ? 'WARNING' : 'SECURE';

    return {
        systemStatus,
        threatLevel,
        totalAlerts,
        insights,
        recommendations: Array.from(recommendations),
        processedLogs
    };
}

module.exports = {
    analyzeLogs
};
