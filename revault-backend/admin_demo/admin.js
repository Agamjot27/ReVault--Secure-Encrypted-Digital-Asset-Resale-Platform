// ReVault Admin Dashboard JavaScript

class AdminDashboard {
    constructor() {
        this.apiBase = 'http://localhost:8000/api';
        this.token = localStorage.getItem('admin_token');
        this.init();
    }

    init() {
        this.setupEventListeners();
        if (this.token) {
            this.showDashboard();
            this.loadDashboardData();
        }
    }

    setupEventListeners() {
        // Login button
        document.getElementById('loginBtn').addEventListener('click', () => {
            document.getElementById('loginModal').style.display = 'block';
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });

        // Refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadAssets();
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    async login() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        console.log('Attempting login with:', { username, password }); // Debug log

        this.showLoading(true);

        try {
            const response = await fetch(`${this.apiBase}/auth/admin-login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();
            console.log('Login response:', { status: response.status, data }); // Debug log

            if (response.ok) {
                this.token = data.access_token;
                localStorage.setItem('admin_token', this.token);
                document.getElementById('loginModal').style.display = 'none';
                this.showDashboard();
                this.loadDashboardData();
                this.showToast('Login successful!', 'success');
            } else {
                console.error('Login failed:', data);
                this.showToast(data.detail || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showToast('Network error. Please try again.', 'error');
        }

        this.showLoading(false);
    }

    logout() {
        this.token = null;
        localStorage.removeItem('admin_token');
        this.hideDashboard();
        this.showToast('Logged out successfully', 'success');
    }

    showDashboard() {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
        document.getElementById('dashboardContent').style.display = 'block';
    }

    hideDashboard() {
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'none';
    }

    async loadDashboardData() {
        await Promise.all([
            this.loadDashboardStats(),
            this.loadAssets()
        ]);
    }

    async loadDashboardStats() {
        try {
            const response = await fetch(`${this.apiBase}/admin/dashboard`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.updateStats(data.statistics);
            }
        } catch (error) {
            console.error('Error loading dashboard stats:', error);
        }
    }

    updateStats(stats) {
        document.getElementById('totalAssets').textContent = stats.total_assets || 0;
        document.getElementById('pendingAssets').textContent = stats.pending_approval || 0;
        document.getElementById('activeAssets').textContent = stats.active_listings || 0;
        document.getElementById('totalUsers').textContent = stats.total_users || 0;
    }

    async loadAssets() {
        this.showLoading(true);

        try {
            const response = await fetch(`${this.apiBase}/admin/listings`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (response.ok) {
                const assets = await response.json();
                this.renderAssetsTable(assets);
            } else {
                this.showToast('Failed to load assets', 'error');
            }
        } catch (error) {
            console.error('Error loading assets:', error);
            this.showToast('Network error loading assets', 'error');
        }

        this.showLoading(false);
    }

    renderAssetsTable(assets) {
        const tbody = document.getElementById('assetsTableBody');
        tbody.innerHTML = '';

        assets.forEach(asset => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${asset.id.substring(0, 8)}...</td>
                <td>${asset.title}</td>
                <td>${asset.category}</td>
                <td>$${asset.price}</td>
                <td><span class="status-badge status-${asset.status}">${asset.status}</span></td>
                <td>${asset.data_hash.substring(0, 16)}...</td>
                <td>
                    <button class="btn btn-small btn-primary" onclick="adminDashboard.viewAsset('${asset.id}')">
                        View Details
                    </button>
                    <button class="btn btn-small btn-success" onclick="adminDashboard.decryptAsset('${asset.id}')">
                        Decrypt
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="adminDashboard.verifyIntegrity('${asset.id}')">
                        Verify
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    async viewAsset(assetId) {
        this.showLoading(true);

        try {
            const response = await fetch(`${this.apiBase}/admin/listings`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (response.ok) {
                const assets = await response.json();
                const asset = assets.find(a => a.id === assetId);
                
                if (asset) {
                    this.showAssetDetails(asset);
                }
            }
        } catch (error) {
            console.error('Error loading asset details:', error);
            this.showToast('Failed to load asset details', 'error');
        }

        this.showLoading(false);
    }

    showAssetDetails(asset) {
        const detailsHtml = `
            <div class="asset-detail-grid">
                <div class="detail-item">
                    <div class="detail-label">Asset ID</div>
                    <div class="detail-value">${asset.id}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Title</div>
                    <div class="detail-value">${asset.title}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Category</div>
                    <div class="detail-value">${asset.category}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Price</div>
                    <div class="detail-value">$${asset.price}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Seller ID</div>
                    <div class="detail-value">${asset.seller_id}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Status</div>
                    <div class="detail-value">
                        <span class="status-badge status-${asset.status}">${asset.status}</span>
                    </div>
                </div>
            </div>
            
            <h3>🔒 Encrypted Data</h3>
            <div class="encrypted-data">
                <strong>Ciphertext:</strong><br>
                ${JSON.stringify(asset.encrypted_data, null, 2)}
            </div>
            
            <div class="asset-detail-grid">
                <div class="detail-item">
                    <div class="detail-label">SHA-256 Hash</div>
                    <div class="detail-value">${asset.data_hash}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Digital Signature</div>
                    <div class="detail-value">${asset.signature.substring(0, 50)}...</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Encryption Timestamp</div>
                    <div class="detail-value">${new Date(asset.encryption_timestamp).toLocaleString()}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Views</div>
                    <div class="detail-value">${asset.views}</div>
                </div>
            </div>
        `;

        document.getElementById('assetDetails').innerHTML = detailsHtml;
        document.getElementById('assetModal').style.display = 'block';
    }

    async decryptAsset(assetId) {
        this.showLoading(true);

        try {
            const response = await fetch(`${this.apiBase}/admin/assets/${assetId}/decrypt`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.showDecryptedData(data);
            } else {
                const error = await response.json();
                this.showToast(error.detail || 'Decryption failed', 'error');
            }
        } catch (error) {
            console.error('Error decrypting asset:', error);
            this.showToast('Network error during decryption', 'error');
        }

        this.showLoading(false);
    }

    showDecryptedData(data) {
        const decryptedHtml = `
            <div class="asset-detail-grid">
                <div class="detail-item">
                    <div class="detail-label">Asset ID</div>
                    <div class="detail-value">${data.asset_id}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Title</div>
                    <div class="detail-value">${data.title}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Seller ID</div>
                    <div class="detail-value">${data.seller_id}</div>
                </div>
            </div>
            
            <h3>🔓 Decrypted Credentials</h3>
            <div class="asset-detail-grid">
                <div class="detail-item">
                    <div class="detail-label">Username</div>
                    <div class="detail-value"><strong>${data.decrypted_credentials.username}</strong></div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Password</div>
                    <div class="detail-value"><strong>${data.decrypted_credentials.password}</strong></div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Email</div>
                    <div class="detail-value">${data.decrypted_credentials.email || 'N/A'}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Additional Info</div>
                    <div class="detail-value">${data.decrypted_credentials.additional_info || 'N/A'}</div>
                </div>
            </div>
            
            <h3>🔐 Encryption Verification</h3>
            <div class="asset-detail-grid">
                <div class="detail-item">
                    <div class="detail-label">Data Hash</div>
                    <div class="detail-value">${data.encryption_info.data_hash}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Integrity Verified</div>
                    <div class="detail-value">
                        ${data.encryption_info.integrity_verified ? '✅ PASSED' : '❌ FAILED'}
                    </div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Signature Verified</div>
                    <div class="detail-value">
                        ${data.encryption_info.signature_verified ? '✅ PASSED' : '❌ FAILED'}
                    </div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Encryption Timestamp</div>
                    <div class="detail-value">${new Date(data.encryption_info.encryption_timestamp).toLocaleString()}</div>
                </div>
            </div>
        `;

        document.getElementById('decryptedData').innerHTML = decryptedHtml;
        document.getElementById('decryptModal').style.display = 'block';
    }

    async verifyIntegrity(assetId) {
        this.showLoading(true);

        try {
            const response = await fetch(`${this.apiBase}/admin/verify/${assetId}`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.showToast(data.message, data.integrity_verified ? 'success' : 'error');
            } else {
                const error = await response.json();
                this.showToast(error.detail || 'Verification failed', 'error');
            }
        } catch (error) {
            console.error('Error verifying integrity:', error);
            this.showToast('Network error during verification', 'error');
        }

        this.showLoading(false);
    }

    showLoading(show) {
        document.getElementById('loadingSpinner').style.display = show ? 'flex' : 'none';
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize dashboard when page loads
const adminDashboard = new AdminDashboard();
