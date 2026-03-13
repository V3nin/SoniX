module.exports = {
  apps: [
    {
      name: 'sonix-v1',
      script: 'index.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      exp_backoff_restart_delay: 200,
      min_uptime: '10s',
      max_restarts: 100,
      time: true,
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
