import { defineConfig } from '@adonisjs/lucid'
import env from '#start/env'

const databaseConfig = defineConfig({
  // On lit la connexion par défaut depuis .env
  connection: env.get('DB_CONNECTION', 'sqlite') as 'mysql' | 'sqlite',

  connections: {
    mysql: {
      client: 'mysql2',
      connection: {
        host: env.get('DB_HOST', '127.0.0.1'),
        port: env.get('DB_PORT', 3306),
        user: env.get('DB_USER', 'root'),
        password: env.get('DB_PASSWORD', ''),
        database: env.get('DB_DATABASE', 'simulio'),
      },
      migrations: { naturalSort: true },
      // (pas de healthCheck ici)
    },

    sqlite: {
      client: 'sqlite3', // ou 'better-sqlite3' si tu as installé ce paquet
      connection: {
        filename: env.get('DB_DATABASE', './tmp/dev.sqlite3'),
      },
      useNullAsDefault: true,
      migrations: { naturalSort: true },
      // (pas de healthCheck ici)
    },
  },
})

export default databaseConfig
