const db = require('../config/db');

const Article = {
  create: (data, callback) => {
    const sql = `
      INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        data.titre,
        data.contenu,
        data.auteur,
        data.date,
        data.categorie,
        data.tags
      ],
      function (err) {
        if (err) {
          return callback(err, null);
        }
        callback(null, { id: this.lastID, ...data });
      }
    );
  },

  findAll: (filters, callback) => {
    let sql = `SELECT * FROM articles WHERE 1=1`;
    const params = [];

    if (filters.categorie) {
      sql += ` AND categorie = ?`;
      params.push(filters.categorie);
    }

    if (filters.auteur) {
      sql += ` AND auteur = ?`;
      params.push(filters.auteur);
    }

    if (filters.date) {
      sql += ` AND date = ?`;
      params.push(filters.date);
    }

    sql += ` ORDER BY id DESC`;

    db.all(sql, params, (err, rows) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, rows);
    });
  },

  findById: (id, callback) => {
    const sql = `SELECT * FROM articles WHERE id = ?`;

    db.get(sql, [id], (err, row) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, row);
    });
  },

  update: (id, data, callback) => {
    const sql = `
      UPDATE articles
      SET titre = ?, contenu = ?, auteur = ?, date = ?, categorie = ?, tags = ?
      WHERE id = ?
    `;

    db.run(
      sql,
      [
        data.titre,
        data.contenu,
        data.auteur,
        data.date,
        data.categorie,
        data.tags,
        id
      ],
      function (err) {
        if (err) {
          return callback(err, null);
        }
        callback(null, this.changes);
      }
    );
  },

  delete: (id, callback) => {
    const sql = `DELETE FROM articles WHERE id = ?`;

    db.run(sql, [id], function (err) {
      if (err) {
        return callback(err, null);
      }
      callback(null, this.changes);
    });
  },

  search: (query, callback) => {
    const sql = `
      SELECT * FROM articles
      WHERE titre LIKE ? OR contenu LIKE ?
      ORDER BY id DESC
    `;

    const searchTerm = `%${query}%`;

    db.all(sql, [searchTerm, searchTerm], (err, rows) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, rows);
    });
  }
};

module.exports = Article;

