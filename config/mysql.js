function getMysqlConfig() {
  const sslSetting = process.env.DB_SSL;
  return {
    host: process.env.DB_HOST || process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || process.env.MYSQL_PORT) || 3306,
    user: process.env.DB_USER || process.env.MYSQL_USER || 'root',
    password: process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || '',
    database: process.env.DB_NAME || process.env.MYSQL_DATABASE || 'campus_maintenance',
    ssl: /^(1|true|yes)$/i.test(sslSetting || '') ? {} : undefined
  };
}

function shouldCreateDatabase() {
  const configured = process.env.DB_AUTO_CREATE_DATABASE;
  if (configured === undefined) return process.env.NODE_ENV !== 'production';
  return !/^(0|false|no)$/i.test(configured);
}

module.exports = { getMysqlConfig, shouldCreateDatabase };
