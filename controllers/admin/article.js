const Sequelize = require("sequelize");
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_sequelize');

const models = require('../../models');

const createArticle = (req, res) => {
  let name = req.body.name;
  let slug = req.body.slug;
  let image = req.body.image;
  let body = req.body.body;

  models.Article.create({
    name: name,
    slug: slug,
    image: image,
    body: body,
    published: new Date().toISOString().slice(0, 19).replace('T', ' ')
  })
  .then(article => {
    console.log(article);
    return res.status(200).json({ message: 'New article is added', article });
  })
  .catch(error => {
    return res.status(500).send(error.message);
  });
};


const updateArticle = (req, res) => {
  if (req.method === 'GET') {
    models.Article.findByPk(req.params.id)
      .then(article => {
        if (!article) {
          return res.status(404).json({ message: 'Article not found' });
        }
        models.Author.findAll()
          .then(authors => {
            return res.status(200).json({ article, authors });
          });
      })
      .catch(error => {
        return res.status(500).send(error.message);
      });
  } else if (req.method === 'POST') {
    let name = req.body.name;
    let slug = req.body.slug;
    let image = req.body.image;
    let body = req.body.body;
    let author_id = req.body.author_id;

    models.Article.update(
      {
        name: name,
        slug: slug,
        image: image,
        body: body,
        author_id: author_id
      },
      {
        where: { id: req.params.id }
      }
    )
    .then(result => {
      return res.status(200).json({ message: 'Article is updated', result });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
  }
};

const deleteArticle = (req, res) => {
  models.Article.destroy({
    where: {
      id: req.params.id
    }
  })
  .then(deleted => {
    if (deleted) {
      return res.status(200).json({ message: 'Article is deleted' });
    }
    return res.status(404).json({ message: 'Article not found' });
  })
  .catch(error => {
    return res.status(500).send(error.message);
  });
};

module.exports = {
    createArticle,
    updateArticle,
    deleteArticle
};